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
  const uniq=new Map();for(const e of E){const k=norm(e.n)+'|'+e.y,o=uniq.get(k);if(!o||e.r>o.r)uniq.set(k,{...e,f:look(e.n,e.y),c:(o?o.c:0)+1});else o.c++}
  S.U=[...uniq.values()];S.known=S.U.filter(u=>u.f);S.unknown=S.U.filter(u=>!u.f);
  S.top=[...S.U].filter(u=>u.r||u.l).sort((a,b)=>b.r-a.r||b.l-a.l||b.c-a.c||hash(a.n)-hash(b.n)).slice(0,4);
  S.g={};S.gw={};const dirs={};
  for(const u of S.known){for(const c of u.f.g){S.g[c]=(S.g[c]||0)+1;S.gw[c]=(S.gw[c]||0)+Math.max(.3,1+(u.r&&S.avg?(u.r-S.avg)*.5:0)+(u.l?.4:0))}
    if(u.f.dir)dirs[u.f.dir]=(dirs[u.f.dir]||0)+1}
  S.genres=ranked(S.g).filter(x=>x[0]!=='d'||S.known.length<6).concat(S.g.d&&S.known.length>=6?[['d',S.g.d]]:[]).sort((a,b)=>b[1]-a[1]);
  S.dir=ranked(dirs,1)[0]||['',0];
  const H=S.habits=new Set();if(S.rated>4&&S.avg<3)H.add('H');if(S.rated>4&&S.avg>=3.8)H.add('G');if(S.rew/S.n>=.15)H.add('R');
  if(S.maxDay[1]>=4||Math.max(...S.months)>=20)H.add('B');if(Object.keys(S.dec).length>=7)H.add('X');if(S.dated>4&&S.weekend>=.5)H.add('W');
  if(S.n<30&&!recent)H.add('S');if(S.dir[1]>=4)H.add('O');if(S.fresh>=Math.max(6,S.n*.2))H.add('N');
  S.ach=achievements(S);return S}

function achievements(S){const c=Object.keys(S.dec).length,gs=Object.keys(S.g).length,mAct=S.months.filter(x=>x).length,old=S.E.filter(e=>e.y&&e.y<1960).length;
  const tier=[10,25,50,100,200,365,500,1000],hit=tier.filter(t=>S.n>=t).pop()||10;
  const A=(id,name,v,goal,detail,show)=>({id,name,v,goal,on:v>=goal,detail,show:show??v});
  const L=[A('count',{10:'First reel',25:'Regular seat',50:'Half century',100:'Century club',200:'Double century',365:'Film a day',500:'Projectionist',1000:'Lives at the cinema'}[hit],S.n,hit,S.n+' films logged',hit+(S.n>=hit?'+':'')),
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
// A made-up diary so the page opens mid-story.
function sampleLog(){const log=[];const pick=FILMS.filter(f=>f.y<2027).map(f=>({f,k:hash('s7'+f.n)%1000-(/[ri]/.test(f.g)?330:0)-(/[nm]/.test(f.g)?120:0)+(/[aj]/.test(f.g)?150:0)})).sort((a,b)=>a.k-b.k).slice(0,104).map(x=>x.f);
  const w=[6,7,11,5,6,8,9,7,8,17,9,11];let i=0;w.forEach((c,m)=>{for(let j=0;j<c&&i<pick.length;j++,i++){const f=pick[i],h=hash(f.n+'r');
    const day=m===9&&j<4?18:1+hash(f.n+'d')%28,r=[2,2.5,3,3,3.5,3.5,3.5,4,4,4,4.5,4.5,5,5,.5,3][h%16];
    log.push({n:f.n,y:f.y,r:r===.5&&h%3?3:r,d:`2026-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`,w:h%9===0?1:0,l:r>=4.5?1:0})}});
  return{log,diary:true,user:'sample',sample:true}}
if(typeof module!=='undefined')module.exports={stats,castFor,evidence,sampleLog,CAST,FILMS,buildLog};
