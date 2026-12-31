// Reads the export, works out the year's numbers, the achievements and the casting. No page code here.
const norm=s=>String(s).normalize('NFD').replace(/\p{M}/gu,m=>/[\u0300-\u036f]/.test(m)?'':m).toLowerCase().replace(/&/g,'and').replace(/[^\p{L}\p{M}\p{N}]/gu,'');
const FILMS=[],GUIDE=new Map();
for(const line of FILM_TEXT.split('\n')){const [dir,list]=line.split('|');
  for(const x of list.split(/;(?=\d{4}[a-z])/)){const m=x.match(/^(\d{4})([a-z]+) (.+)$/);if(!m)throw Error('bad film '+x);
    const f={n:m[3],y:+m[1],g:m[2],dir};FILMS.push(f);const k=norm(f.n);GUIDE.has(k)?GUIDE.get(k).push(f):GUIDE.set(k,[f])}}
const slug=s=>s.normalize('NFD').replace(/[^A-Za-z0-9 ]/g,'').trim().toLowerCase().replace(/ +/g,'-');
const CAST=CAST_TEXT.split('\n').map(l=>{const [n,film,y,g,h,why]=l.split('|');return{id:slug(n),n,film,y:+y,g,h,why}});
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.codePointAt(0),16777619);return h>>>0};
let TAGS={}; // titles Claude studied for this viewer: "title|year" -> [codes, director]
function look(n,y){const l=GUIDE.get(norm(n));if(l){const f=l.find(f=>Math.abs(f.y-y)<2);if(f)return f}
  const t=TAGS[norm(n)+'|'+y];return t&&t[0]?{g:t[0],dir:t[1]}:null}

function parseCSV(t){const rows=[];let r=[],v='',q=false;t=t.replace(/^\ufeff/,'');
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){v+='"';i++}else q=false}else v+=c}
    else if(c==='"')q=true;else if(c===','){r.push(v);v=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;r.push(v);v='';if(r.length>1||r[0])rows.push(r);r=[]}
    else v+=c}
  if(v||r.length){r.push(v);rows.push(r)}
  const h=(rows.shift()||[]).map(s=>s.trim().toLowerCase());return rows.map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]||''])))}
const isDate=d=>/^\d{4}-\d\d-\d\d$/.test(d)?d:null;
// tables: {diary,ratings,watched,likes,profile} of CSV text -> one log
function buildLog(t){const P=k=>t[k]?parseCSV(t[k]):[];const key=x=>norm(x.name)+'|'+x.year;
  const rate=new Map(P('ratings').map(x=>[key(x),+x.rating||0])),like=new Set(P('likes').map(key)),log=[],seen=new Set();
  for(const x of P('diary')){if(!x.name)continue;seen.add(key(x));
    log.push({n:x.name,y:+x.year||0,r:+x.rating||rate.get(key(x))||0,d:isDate(x['watched date'])||isDate(x.date),w:/yes|true/i.test(x.rewatch)?1:0,l:like.has(key(x))?1:0})}
  const diary=log.length>0;
  for(const src of['watched','ratings'])for(const x of P(src)){if(!x.name||seen.has(key(x)))continue;seen.add(key(x));
    log.push({n:x.name,y:+x.year||0,r:rate.get(key(x))||+x.rating||0,d:diary?null:isDate(x.date),w:0,l:like.has(key(x))?1:0})}
  return{log,diary,user:(P('profile')[0]||{}).username||''}}

const DAY=864e5,num=d=>{const [y,m,a]=d.split('-').map(Number);return Date.UTC(y,m-1,a)/DAY};
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const WK=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const nice=d=>{const [y,m,a]=d.split('-').map(Number);return a+' '+MON[m-1]};
const BASE={};for(const f of FILMS)for(const c of f.g)BASE[c]=(BASE[c]||0)+1/FILMS.length;
const ranked=(o,n=99)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n);

function stats(L,year){const recent=year==='recent',all=year==='all'||recent,E=L.log.filter(e=>all||(e.d&&e.d.startsWith(year)));
  const S={year,all,recent,n:E.length,E,label:recent?'Latest films':all?'All time':year,when:recent?'lately':all?'all time':year};if(!E.length)return S;
  const D=E.filter(e=>e.d),rated=E.filter(e=>e.r);
  S.months=Array(12).fill(0);S.wk=Array(7).fill(0);const days={};
  for(const e of D){S.months[+e.d.slice(5,7)-1]++;S.wk[((num(e.d)+4)%7+7)%7]++;days[e.d]=(days[e.d]||0)+1}
  S.dated=D.length;S.bigMonth=S.months.indexOf(Math.max(...S.months));S.bigDay=S.wk.indexOf(Math.max(...S.wk));
  S.maxDay=ranked(days,1)[0]||['',0];S.weekend=D.length?(S.wk[0]+S.wk[6])/D.length:0;
  let run=0,best=0,p=-9;for(const d of Object.keys(days).map(num).sort((a,b)=>a-b)){run=d===p+1?run+1:1;best=Math.max(best,run);p=d}S.streak=best;
  S.hist=Array(10).fill(0);for(const e of rated)S.hist[Math.max(0,Math.min(9,Math.round(e.r*2)-1))]++;
  S.rated=rated.length;S.avg=rated.length?rated.reduce((a,e)=>a+e.r,0)/rated.length:0;S.fives=S.hist[9];S.halves=S.hist[0];
  S.rew=E.filter(e=>e.w).length;S.dec={};for(const e of E)if(e.y)S.dec[Math.floor(e.y/10)*10]=(S.dec[Math.floor(e.y/10)*10]||0)+1;
  S.oldest=E.filter(e=>e.y).sort((a,b)=>a.y-b.y)[0];S.fresh=all?0:E.filter(e=>e.y===+year).length;
  const uniq=new Map();for(const e of E){const k=norm(e.n)+'|'+e.y,o=uniq.get(k);if(!o||e.r>o.r)uniq.set(k,{...e,f:look(e.n,e.y),c:(o?o.c:0)+1,again:!!(e.w||o?.again)});else{o.c++;o.again=o.again||!!e.w}}
  S.U=[...uniq.values()];S.known=S.U.filter(u=>u.f);S.unknown=S.U.filter(u=>!u.f);
  S.g={};S.gw={};const dirs={};
  for(const u of S.known){for(const c of u.f.g){S.g[c]=(S.g[c]||0)+1;S.gw[c]=(S.gw[c]||0)+Math.max(.3,1+(u.r&&S.avg?(u.r-S.avg)*.5:0)+(u.l?.4:0))}
    if(u.f.dir)dirs[u.f.dir]=(dirs[u.f.dir]||0)+1}
  S.genres=ranked(S.g).filter(x=>x[0]!=='d'||S.known.length<6).concat(S.g.d&&S.known.length>=6?[['d',S.g.d]]:[]).sort((a,b)=>b[1]-a[1]);
  S.dir=ranked(dirs,1)[0]||['',0];S.dirs=dirs;
  // Top four: your stars first, then likes, then films you went back to, then how well each fits the rest of your year.
  const fit=u=>u.f?[...u.f.g].reduce((a,c)=>a+(S.g[c]||0)/S.known.length,0)/u.f.g.length+(dirs[u.f.dir]>1?.5:0):0;
  S.top=[...S.U].filter(u=>u.r||u.l).sort((a,b)=>b.r-a.r||b.l-a.l||(b.c+b.again)-(a.c+a.again)||fit(b)-fit(a)||hash(a.n)-hash(b.n)).slice(0,4);const used={};S.why=S.top.map((u,i)=>topWhy(S,u,i,used));
  const H=S.habits=new Set();if(S.rated>4&&S.avg<3)H.add('H');if(S.rated>4&&S.avg>=3.8)H.add('G');if(S.rew/S.n>=.15)H.add('R');
  if(S.maxDay[1]>=4||Math.max(...S.months)>=20)H.add('B');if(Object.keys(S.dec).length>=7)H.add('X');if(S.dated>4&&S.weekend>=.5)H.add('W');
  if(S.n<30&&!recent)H.add('S');if(S.dir[1]>=4)H.add('O');if(S.fresh>=Math.max(6,S.n*.2))H.add('N');
  S.ach=achievements(S);return S}

function achievements(S){const c=Object.keys(S.dec).length,gs=Object.keys(S.g).length,mAct=S.months.filter(x=>x).length,old=S.E.filter(e=>e.y&&e.y<1960).length;
  const tier=TIERS.map(t=>t[0]),hit=tier.filter(t=>S.n>=t).pop()||10;
  const A=(id,name,v,goal,detail,show)=>({id,name,v,goal,on:v>=goal,detail,show:show??v});
  const L=[A('count',Object.fromEntries(TIERS)[hit],S.n,hit,S.n+' films logged',hit+(S.n>=hit?'+':'')),
   A('marathon','Triple bill',S.maxDay[1],3,S.maxDay[1]>=3?S.maxDay[1]+' films on '+nice(S.maxDay[0]):'3 films in one day'),
   A('streak','On a roll',S.streak,5,S.streak>=5?S.streak+' days in a row':'5 days in a row'),
   A('cal','Full calendar',mAct,12,'A film in all 12 months'),
   A('month','Blockbuster month',Math.max(...S.months),15,S.months[S.bigMonth]>=15?S.months[S.bigMonth]+' films in '+MON[S.bigMonth]:'15 films in one month'),
   A('time','Time traveller',c,6,c>=6?'Films from '+c+' decades':'Films from 6 decades'),
   A('old','Silver screen',old,3,old>=3?old+' films made before 1960':'3 films made before 1960'),
   A('gen','Genre omnivore',gs,12,gs>=12?gs+' genres covered':'12 genres covered'),
   A('five','Easily enchanted',S.fives,8,S.fives>=8?S.fives+' five-star ratings':'8 five-star ratings'),
   A('half','Brutal honesty',S.halves,1,S.halves?S.halves+' half-star rating'+(S.halves>1?'s':''):'Give one half-star rating','½'),
   A('enc','Encore',S.rew,5,S.rew>=5?S.rew+' rewatches':'5 rewatches'),
   A('dir','Director devotee',S.dir[1],4,S.dir[1]>=4?S.dir[1]+' by '+S.dir[0]:'4 films by one director'),
   A('week','Weekend regular',Math.round(S.weekend*100),50,S.weekend>=.5?Math.round(S.weekend*100)+'% watched at weekends':'Half your films at weekends',Math.round(S.weekend*100)+'%'),
   A('hor','Lights on, please',S.g.h||0,8,(S.g.h||0)>=8?S.g.h+' horror films':'8 horror films')];
  if(!S.all)L.push(A('new','Opening night',S.fresh,10,S.fresh>=10?S.fresh+' releases from '+S.year:'10 releases from '+S.year));
  return L}

// What an achievement means and how this diary earned it, with the films that count towards it.
const TIERS=[[10,'First reel'],[25,'Regular seat'],[50,'Half century'],[100,'Century club'],[200,'Double century'],[365,'Film a day'],[500,'Projectionist'],[1000,'Lives at the cinema']];
function explain(S,a){const P=(n,w)=>`${n} ${w}${n===1?'':'s'}`,left=Math.max(0,a.goal-a.v),y=S.recent?'lately':S.all?'so far':'in '+S.year,at=f=>S.E.filter(f),un=l=>[...new Map(l.map(e=>[norm(e.n)+'|'+e.y,e])).values()].sort((p,q)=>(q.r||0)-(p.r||0)),go=w=>`${P(left,w)} to go.`,r=(what,how,films=[],head='The films that count')=>({what,how,films:un(films),head});
  switch(a.id){
  case'count':{const n=TIERS.find(t=>t[0]>S.n);return r('This one grows with your diary. The more films you log, the higher the badge.',`You logged ${P(S.n,'film')} ${y}.`+(n?` Next is ${n[1]} at ${n[0]}, ${P(n[0]-S.n,'film')} away.`:' That is the highest there is.'))}
  case'marathon':return r('Watch three or more films in a single day.',S.maxDay[1]?`Your biggest day was ${nice(S.maxDay[0])}, with ${P(S.maxDay[1],'film')}.`+(a.on?'':' '+go('more film')):'None of your films have a date yet.',S.maxDay[1]>1?at(e=>e.d===S.maxDay[0]):[],'What you watched that day');
  case'streak':{const ds=[...new Set(S.E.filter(e=>e.d).map(e=>e.d))].sort();let b=[],c=[];for(const d of ds){c=c.length&&num(d)===num(c[c.length-1])+1?[...c,d]:[d];if(c.length>b.length)b=c}return r('Watch at least one film every day, five days in a row.',b.length>1?`Your longest run was ${b.length} days, from ${nice(b[0])} to ${nice(b[b.length-1])}.`+(a.on?'':' '+go('more day')):'No two days in a row yet.',b.length>1?at(e=>b.includes(e.d)):[],'The films in that run')}
  case'cal':{const z=S.months.map((v,i)=>v?'':MON[i]).filter(Boolean),m=S.months.indexOf(Math.min(...S.months));return r('Log a film in every month of the year.',a.on?`No month went without one. Your quietest was ${MON[m]} with ${S.months[m]}.`:`${P(a.v,'month')} done. Still empty: ${z.join(', ')}.`)}
  case'month':return r('Watch 15 films or more in one month.',a.v?`${MON[S.bigMonth]} was your biggest month, with ${P(a.v,'film')}.`+(a.on?'':' '+go('more film')):'None of your films have a date yet.',a.v?at(e=>e.d&&+e.d.slice(5,7)-1===S.bigMonth):[],a.v?'Your '+MON[S.bigMonth]:'');
  case'time':return r('Watch films from six different decades.',`Yours come from ${P(a.v,'decade')}: ${Object.keys(S.dec).sort().map(d=>d+'s').join(', ')}.`+(a.on?'':' '+go('more decade')),Object.keys(S.dec).sort().map(d=>S.U.find(u=>Math.floor(u.y/10)*10===+d)).filter(Boolean),'One from each decade');
  case'old':return r('Watch three films made before 1960.',a.v?`You watched ${a.v}.`+(a.on?` The oldest is ${S.oldest.n}, from ${S.oldest.y}.`:' '+go('more film')):'None yet. Something in black and white is a good start.',at(e=>e.y&&e.y<1960));
  case'gen':return r('Watch films across 12 different genres.',a.v?`You covered ${a.v}: ${S.genres.map(g=>GENRES[g[0]]).join(', ')}.`+(a.on?'':' '+go('more genre')):'Your films are still being studied.');
  case'five':return r('Give eight films the full five stars.',`You gave ${P(a.v,'film')} five stars.`+(a.on?' You love easily, and that is a gift.':' '+go('more film')),at(e=>e.r===5),'Your five-star films');
  case'half':return r('Give a film half a star, the lowest rating there is.',a.v?`You did it ${a.v===1?'once':a.v===2?'twice':a.v+' times'}. No mercy.`:'You have not been that harsh yet.',at(e=>e.r===.5),'The unlucky ones');
  case'enc':return r('Go back to films you have already seen, five times.',`You logged ${P(a.v,'rewatch').replace('rewatchs','rewatches')}.`+(a.on?'':` ${left} to go.`),at(e=>e.w),'The ones you went back to');
  case'dir':return r('Watch four films by the same director.',a.v?`You watched ${P(a.v,'film')} by ${S.dir[0]}.`+(a.on?'':' '+go('more film')):'Your films are still being studied.',a.v>1?S.known.filter(u=>u.f.dir===S.dir[0]):[],a.v>1?'By '+S.dir[0]:'');
  case'week':return r('Watch at least half of your films on a Saturday or Sunday.',S.dated?`${S.wk[6]} on Saturdays and ${S.wk[0]} on Sundays. That is ${a.v}% of your dated films.`:'None of your films have a date yet.');
  case'hor':return r('Watch eight horror films.',a.v?`You got through ${a.v}.`+(a.on?' Sleep well.':' '+go('more film')):'None yet. Leave the lights on.',S.known.filter(u=>u.f.g.includes('h')));
  case'new':return r(`Watch 10 films in the year they came out.`,`You watched ${P(a.v,'film')} released in ${S.year}.`+(a.on?'':' '+go('more film')),at(e=>e.y===+S.year),'New in '+S.year)}
  return r(a.detail,'')}

// Why a film made the top four, using only what is in the diary. The first line is short, the rest is the detail.
function topWhy(S,u,i,used={}){const o=[],up=u.r-S.avg,add=(k,t,v)=>o.push([k,t,v-(used[k]||0)*1.1]),g=u.f&&[...u.f.g].filter(c=>c!=='d').sort((a,b)=>(S.g[b]||0)-(S.g[a]||0))[0];
  const near=f=>{const l=S.U.filter(f);return l.length>=4&&u.r&&!l.some(x=>x!==u&&x.r>u.r)?l.length:0},m=u.d?+u.d.slice(5,7)-1:-1,dc=Math.floor(u.y/10)*10,inM=!S.all&&m>=0?near(x=>x.d&&+x.d.slice(5,7)-1===m):0,inD=u.y?near(x=>Math.floor(x.y/10)*10===dc):0,inG=g?near(x=>x.f&&x.f.g.includes(g)):0;
  if(u.c>1)add('again',`You watched it ${u.c} times`,3.2);else if(u.again)add('again','You went back for another watch',3);
  if(u.f&&S.dirs[u.f.dir]>2)add('dir',`${u.f.dir} got ${S.dirs[u.f.dir]} evenings from you, and this one led`,2.7);
  if(u.r===5)add('five',S.fives===1?'The only film you gave five stars':S.fives<=8?`One of just ${S.fives} films you gave five stars`:'It got the full five stars',S.fives<=8?2.9:2);
  else if(u.r&&up>=.5)add('five',`${u.r} stars, ${up.toFixed(1)} above your average`,2.3);else if(u.r)add('five',`You gave it ${u.r} stars`,1);
  if(inM)add('month',`Out of ${inM} films in ${MON[m]}, nothing beat it`,2.6);if(u.y&&u.y<1970)add('old',`Made in ${u.y}, and it still held its own`,2.55);
  if(inG)add('genre',`You watched ${inG} ${GENRES[g].toLowerCase()} films, and none scored higher`,2.5);if(inD)add('dec',`Nothing else you saw from the ${dc}s scored higher`,2.2);
  if(u.l)add('like','You gave it a heart too',1.7);if(u.d)add('day',`You saw it on ${nice(u.d)}`,.9);
  o.sort((a,b)=>b[2]-a[2]);const p=o.slice(0,3);for(const x of p)used[x[0]]=(used[x[0]]||0)+1;return{head:p[0]?.[1]||'It stayed with you',more:p.slice(1).map(x=>x[1])}}
const HAB={H:S=>`You average ${S.avg.toFixed(1)} stars, so praise from you means something.`,G:S=>`You average ${S.avg.toFixed(1)} stars. You go in hoping to love it.`,R:S=>`${S.rew} of your ${S.n} were rewatches.`,B:S=>S.maxDay[1]>=4?`You watched ${S.maxDay[1]} films in one day.`:`${S.months[S.bigMonth]} films in ${MON[S.bigMonth]} alone.`,X:S=>`Your films span ${Object.keys(S.dec).length} decades.`,W:S=>`${Math.round(S.weekend*100)}% of your films were at the weekend.`,S:S=>`${S.n} films, picked with care.`,O:S=>`${S.dir[1]} films by ${S.dir[0]}.`,N:S=>`${S.fresh} were released in ${S.year}.`};
// Best character not in `out`. Genre taste against the guide's average, era, viewing habits, and the character's own film.
function castFor(S,out,seed){const T=Object.values(S.gw).reduce((a,b)=>a+b,0)||1,B=Object.values(BASE).reduce((a,b)=>a+b,0),lift={};
  for(const c in GENRES){const s=((S.gw[c]||0)+2*BASE[c]/B)/(T+2),b=BASE[c]/B;lift[c]=Math.max(-1.5,Math.min(1.8,Math.log2(s/b)))+s*1.5}
  const era=y=>y<1970?0:y<1990?1:y<2010?2:3,es=[0,0,0,0];for(const e of S.E)if(e.y)es[era(e.y)]++;const eb=CAST.reduce((a,c)=>(a[era(c.y)]++,a),[0,0,0,0]);
  const mine=new Map(S.U.map(u=>[norm(u.n),u]));
  return CAST.filter(c=>!out.has(c.id)).map(c=>{let s=0,w=0;[...c.g].forEach((x,i)=>{const k=[3,2,1][i]||1;s+=k*lift[x];w+=k});s/=w;
    const e=era(c.y);s+=.35*Math.max(-1.5,Math.min(1.5,Math.log2((es[e]/S.n+.05)/(eb[e]/CAST.length+.05))));
    for(const h of c.h)if(S.habits.has(h))s+=.55;
    const u=mine.get(norm(c.film));if(u)s+=u.r?(u.r-3)*.45+.3:.4;
    s+=hash(seed+c.id)%1000/1000*.12;return{c,s,u}}).sort((a,b)=>b.s-a.s)[0]||null}
function evidence(S,m){const o=[],c=m.c;
  const gs=[...c.g].filter(g=>S.g[g]).sort((a,b)=>S.g[b]/BASE[b]-S.g[a]/BASE[a]);
  if(gs[0]){const fs=S.known.filter(u=>u.f.g.includes(gs[0])).sort((a,b)=>b.r-a.r).slice(0,2).map(u=>u.n);o.push(`${GENRES[gs[0]]} runs through your log: ${S.g[gs[0]]} film${S.g[gs[0]]>1?'s':''}, including ${fs.join(' and ')}.`)}
  for(const h of c.h)if(S.habits.has(h))o.push(HAB[h](S));
  if(m.u)o.push(m.u.r?`You gave ${c.film} ${m.u.r} star${m.u.r===1?'':'s'}.`:`You watched ${c.film}.`);
  if(o.length<2&&S.rated)o.push(`You average ${S.avg.toFixed(1)} stars over ${S.rated} ratings.`);
  return o}
// The on-screen character who would be the best company: next-best match from a different film, with what you share.
function buddyFor(S,ch,seed){const out=new Set(CAST.filter(c=>c.id===ch.id||norm(c.film)===norm(ch.film)).map(c=>c.id)),m=castFor(S,out,seed+'buddy');if(!m)return null;const c=m.c,g=[...c.g].filter(x=>S.g[x]).sort((a,b)=>S.g[b]/BASE[b]-S.g[a]/BASE[a])[0],h=[...c.h].find(x=>S.habits.has(x)),sh=[];
  if(g)sh.push(`You would both pick ${GENRES[g].toLowerCase()} without a vote`);
  sh.push({H:'Neither of you hands out praise for free',G:'You would both leave the cinema smiling',R:'Neither of you minds seeing it again',B:'Neither of you knows how to stop at one',X:'You would both happily watch something ancient',W:'Your weekends are already booked together',S:'You both choose carefully, then commit',O:'You both follow a director to the end',N:'You would both be there on opening night'}[h]||'You would argue about the ending all the way home');
  if(m.u)sh.push(m.u.r>=3.5?`You already gave their film ${m.u.r} stars`:'You have already seen their film');return{c,sh}}
// Who you are in the group chat. Each type is: title, your reply to the question, what the chat says next, and the
// habit that has to be true, given as the line that proves it. The name picks one that fits; tapping the card shows the next.
const SH=(S,g,n=4,q=.2)=>(S.g[g]||0)>=n&&S.g[g]/(S.known.length||1)>=q?`You watched ${S.g[g]} ${GENRES[g].toLowerCase()} films.`:'',PART=(n,t)=>Math.round(n/t*100);
const PALS=[
 ['The one who has already seen it','Seen it. Twice this week. Go.','Every time.',S=>S.maxDay[1]>=4?`You watched ${S.maxDay[1]} films in one day.`:''],
 ['The one who never sleeps','One more. It is only 2 a.m.','Go to bed.',S=>S.maxDay[1]>=3?`${S.maxDay[1]} films on ${nice(S.maxDay[0])}, back to back.`:''],
 ['The walking watchlist','I have a list. It is long.','How long?',S=>S.n>=100?`${S.n} films, and you are still going.`:''],
 ['The human film archive','Pick a number between 1 and 500.','Not this again.',S=>S.n>=200?`You logged ${S.n} films. That is about ${Math.round(S.n/12)} full days.`:''],
 ['The one who goes missing for a month','Sorry. I was in a phase.','We noticed.',S=>Math.max(...S.months)>=12?`${S.months[S.bigMonth]} films in ${MON[S.bigMonth]} alone.`:''],
 ['The one with a streak to protect','Has to be tonight. My streak.','Of course.',S=>S.streak>=4?`You watched something ${S.streak} days in a row.`:''],
 ['The one with notes','It was fine. I have 14 notes.','Here we go.',S=>S.rated>9&&S.avg<3.1?`You average ${S.avg.toFixed(1)} stars, so praise from you means something.`:''],
 ['The tough crowd','Three stars. That is a compliment.','Is it though?',S=>S.rated>9&&S.avg<3.5&&S.fives<=S.rated*.08?`Only ${S.fives} of your ${S.rated} ratings were five stars.`:''],
 ['The one who loved it','Best film ever made. Again.','You said that last week.',S=>S.rated>4&&S.avg>=3.7?`You average ${S.avg.toFixed(1)} stars. You go in hoping to love it.`:''],
 ['The five-star machine','Five stars. No notes.','You always say that.',S=>S.fives>=10?`You gave ${S.fives} films the full five stars.`:''],
 ['The one who walks out angry','Half a star. I want my evening back.','That bad?',S=>S.halves?`You gave ${S.halves===1?'one film':S.halves+' films'} half a star.`:''],
 ['The diplomat','It had good moments.','So, no.',S=>S.rated>19&&(S.hist[5]+S.hist[6])/S.rated>=.4?`${PART(S.hist[5]+S.hist[6],S.rated)}% of your ratings were 3 or 3.5 stars.`:''],
 ['The mystery critic','I watched it. I will not say more.','Stars at least?',S=>S.n>9&&S.rated/S.n<.4?`You rated only ${S.rated} of your ${S.n} films.`:''],
 ['The one who says "again?"','Yes. But we are rewatching.','The same one?',S=>S.rew>=5?`${S.rew} of your ${S.n} were rewatches.`:''],
 ['The one who never looks back','Something new. Always.','No comfort films?',S=>S.n>=30&&S.rew===0?`${S.n} films and not one rewatch.`:''],
 ['The one with a film from 1954','Only if it is in black and white.','Subtitles too?',S=>S.E.filter(e=>e.y&&e.y<1960).length>=3?`Your oldest was ${S.oldest.n}, from ${S.oldest.y}.`:''],
 ['The time traveller','Which decade are we doing?','This one?',S=>Object.keys(S.dec).length>=6?`Your films span ${Object.keys(S.dec).length} decades.`:''],
 ['The 90s kid','Nothing after 1999, please.','Nothing newer?',S=>(S.dec[1990]||0)>=6?`${S.dec[1990]} of your films came from the 1990s.`:''],
 ['The 2000s loyalist','They peaked in 2004.','Prove it.',S=>(S.dec[2000]||0)>=8?`${S.dec[2000]} of your films came from the 2000s.`:''],
 ['The opening-night friend','Already booked us four seats.','What time?',S=>S.fresh>=6?`${S.fresh} of your films were released in ${S.year}.`:''],
 ['The first day, first show person','Row F. 6 a.m. Be there.','6 a.m.?',S=>S.fresh>=20&&S.fresh/S.n>=.3?`${PART(S.fresh,S.n)}% of your films came out in ${S.year}.`:''],
 ['The weekend planner','Saturday. 7 pm. Snacks sorted.','You are the best.',S=>S.dated>4&&S.weekend>=.45?`${Math.round(S.weekend*100)}% of your films were at the weekend.`:''],
 ['The weeknight rebel','It is Tuesday. Perfect.','We have work.',S=>S.dated>9&&S.weekend<=.3?`${Math.round((1-S.weekend)*100)}% of your films were on weekdays.`:''],
 ['The Friday ritual keeper','Friday. Same seats as always.','See you there.',S=>S.dated>9&&S.bigDay===5?`${S.wk[5]} of your films were on a Friday.`:''],
 ['The Sunday scaries cure','Sunday night film. Non-negotiable.','Fine.',S=>S.dated>9&&S.bigDay===0?`${S.wk[0]} of your films were on a Sunday.`:''],
 ['The director completist',S=>`Only if ${S.dir[0]} made it.`,'Obviously.',S=>S.dir[1]>=4?`${S.dir[1]} films by ${S.dir[0]}.`:''],
 ['The one who picks well','One film. But a perfect one.','We trust you.',S=>S.n<30&&!S.recent?`${S.n} film${S.n===1?'':'s'}, picked with care.`:''],
 ['The one who cries first','I am fine. It is dusty in here.','It is not dusty.',S=>SH(S,'d',10,.45)],
 ['The hopeless romantic','Do they end up together?','No spoilers.',S=>SH(S,'r',5,.22)],
 ['The one who picks horror at midnight','Lights off. Phones away.','Absolutely not.',S=>SH(S,'h',5,.1)],
 ['The one who guesses the killer','It is the brother. Watch.','It is minute four.',S=>SH(S,'m',5,.12)],
 ['The one with a plan for the heist','We need a crew of five.','For dinner?',S=>SH(S,'k',5,.18)],
 ['The one holding their breath','No talking. It is about to happen.','What is?',S=>SH(S,'t',6,.22)],
 ['The one who needs explosions','Does anything blow up?','It is a love story.',S=>SH(S,'a',6,.22)],
 ['The one who explains the timeline','Okay, so there are two of him.','Draw it.',S=>SH(S,'s',5,.15)],
 ['The one who cries at animation','It is not just for kids.','Nobody said that.',S=>SH(S,'n',5,.12)],
 ['The one who laughs before the joke','Wait. This bit. This bit.','You are ruining it.',S=>SH(S,'c',6,.22)],
 ['The one who watched it with subtitles','You have to hear the original.','We know.',S=>SH(S,'i',5,.18)],
 ['The one humming the soundtrack','The score alone is worth it.','Stop humming.',S=>SH(S,'u',4,.08)],
 ['The one who stays for the credits','Sit down. There is a scene after.','There is not.',S=>SH(S,'j',4,.08)],
 ['The one who checks the history','That is not what they wore.','Let it go.',S=>SH(S,'o',4,.1)],
 ['The one who picks for everybody','One that Grandma can watch too.','Good call.',S=>SH(S,'y',5,.12)],
 ['The one who wants a quest','How many hours? Good. More.','More?',S=>SH(S,'v',6,.18)],
 ['The one who says yes to anything','I am in. What are we watching?','Finally.',S=>Object.keys(S.g).length>=10?`You covered ${Object.keys(S.g).length} different genres.`:'']];
const ASKS=['Movie tonight?','Film night?','What should we watch?'],ASK=[[/notes$|tough crowd|loved it|five-star|walks out|diplomat|mystery critic|humming|history|cries/,'How was the film?'],[/already seen/,'Have you seen this one?'],[/goes missing/,'Where have you been?'],[/killer|joke|breath|timeline|credits/,'Everyone watching?']];
function palFor(S,seed='',n=0){const fit=PALS.map(p=>({p,why:p[3](S)})).filter(x=>x.why).map(x=>({...x,h:hash(seed+S.year+x.p[0])})).sort((a,b)=>a.h-b.h),x=fit.length?fit[n%fit.length]:{p:['The one who says yes to anything','I am in. What are we watching?','Finally.'],why:`${S.n} film${S.n===1?'':'s'} so far, and always up for another.`},r=x.p[1];
  return{title:x.p[0],reply:typeof r==='function'?r(S):r,then:x.p[2],why:x.why,ask:ASK.find(a=>a[0].test(x.p[0]))?.[1]||ASKS[hash(x.p[0])%ASKS.length],of:fit.length,at:fit.length?n%fit.length:0}}
// How alike two diaries are: the mix of genres, then films both have seen.
function matchPct(S,F){const k=Object.keys(GENRES),v=X=>{const t=Object.values(X.gw).reduce((a,b)=>a+b,0)||1;return k.map(c=>(X.gw[c]||0)/t)},a=v(S),b=v(F),dot=a.reduce((n,x,i)=>n+x*b[i],0),len=x=>Math.sqrt(x.reduce((n,y)=>n+y*y,0))||1;
  const mine=new Map(S.U.map(u=>[norm(u.n)+'|'+u.y,u])),both=F.U.filter(u=>mine.has(norm(u.n)+'|'+u.y)).map(u=>({n:u.n,y:u.y,a:mine.get(norm(u.n)+'|'+u.y).r,b:u.r})),g=k.filter(c=>c!=='d'&&S.g[c]&&F.g[c]).sort((x,y)=>F.g[y]*S.g[y]/S.n-F.g[x]*S.g[x]/S.n)[0];
  return{pct:Math.min(99,Math.max(1,Math.round(100*dot/len(a)/len(b)))),both,g:g?GENRES[g]:'',n:F.n}}
// A made-up diary so the page opens mid-story.
function sampleLog(){const log=[];const pick=FILMS.filter(f=>f.y<2027).map(f=>({f,k:hash('s7'+f.n)%1000-(/[ri]/.test(f.g)?330:0)-(/[nm]/.test(f.g)?120:0)+(/[aj]/.test(f.g)?150:0)})).sort((a,b)=>a.k-b.k).slice(0,104).map(x=>x.f);
  const w=[6,7,11,5,6,8,9,7,8,17,9,11];let i=0;w.forEach((c,m)=>{for(let j=0;j<c&&i<pick.length;j++,i++){const f=pick[i],h=hash(f.n+'r');
    const day=m===9&&j<4?18:1+hash(f.n+'d')%28,r=[2,2.5,3,3,3.5,3.5,3.5,4,4,4,4.5,4.5,5,5,.5,3][h%16];
    log.push({n:f.n,y:f.y,r:r===.5&&h%3?3:r,d:`2026-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`,w:h%9===0?1:0,l:r>=4.5?1:0})}});
  return{log,diary:true,user:'sample',sample:true}}
if(typeof module!=='undefined')module.exports={stats,castFor,evidence,sampleLog,CAST,FILMS,buildLog};
