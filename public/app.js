{
const $=i=>document.getElementById(i),store={get(k,d){try{return JSON.parse(localStorage.getItem('lbw-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('lbw-'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('lbw-'+k)}catch{}}};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let take=1;
TAGS=store.get('tags',{});
let L=store.get('log')||sampleLog(),year,S,match,A=[],idx=0,t0=performance.now(),held=null,db=true,claims={},conf={films:false},assign=store.get('assign',{}),passed=store.get('passed',{}),busy=false;
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const say=(m)=>{$('msg').textContent=m};
const key=()=>(L.sample?'sample':(L.user||'me')+'#'+(L.sig||''))+'|'+year;
const others=()=>{const s=new Set();if(L.sample)return s;for(const k in assign)if(k!==key())s.add(assign[k]);for(const id in claims)if(!claims[id].mine||claims[id].period!==year)s.add(id);return s};
function cast(){const k=key(),o=others();let ps=passed[k]||[];const held0=!L.sample&&Object.keys(claims).find(id=>claims[id].mine&&claims[id].period===year);const want=held0||assign[k];const keep=!L.sample&&want&&(held0||!o.has(want))&&CAST.find(c=>c.id===want);
  let m=null;if(keep){const all=new Set(CAST.map(c=>c.id));all.delete(keep.id);m=castFor(S,all,k)}
  else{m=castFor(S,new Set([...o,...ps]),k);if(!m&&ps.length){passed[k]=ps=[];m=castFor(S,o,k)}
    if(!m){m=castFor(S,new Set(),k);say('Every role has been taken, so the cast list is starting a second run.')}}
  match=m;if(!L.sample){assign[k]=m.c.id;store.set('assign',assign);store.set('passed',passed)}}
const nm=()=>$('name').value.trim();
function build(jump){if(!S||!S.n)return;const cur=A[idx]?.id;A=story(S,nm(),match.c,evidence(S,match));idx=Math.max(0,A.findIndex(a=>a.id===(jump||cur)));
  $('segs').replaceChildren(...A.map((s,i)=>{const b=el('button',{type:'button',onclick:()=>go(i)},el('i',{},el('b')));b.setAttribute('aria-label',`Card ${i+1}: ${s.alt}`);return b}));if(jump)go(idx);else draw()}
function refresh(jump){S=stats(L,year);if(!S.n){say(`No films with a ${year} date in this export. Try another year.`);return}cast();build(jump);role();badges();castList();studyBtn();nudge();posters()}
function role(){const c=match.c,x=$('rolecv').getContext('2d');x.setTransform(.6,0,0,.6,0,0);art(x,c,0,0,1000,1000,9);
  $('rolefor').textContent=(nm()||'You')+(L.sample?', in the sample diary, plays':', your part is');$('rolename').textContent=c.n;$('rolefilm').textContent=`${c.film}, ${c.y}`;$('rolewhy').textContent=c.why;$('roleev').replaceChildren(...evidence(S,match).map(e=>el('li',{textContent:e})));
  const mine=!L.sample&&claims[c.id]?.mine&&claims[c.id].period===year;$('give').hidden=L.sample||!Object.values(claims).some(c=>c.mine);$('claim').hidden=L.sample||!db||mine;$('recast').hidden=!!mine;
  $('claimnote').textContent=L.sample?'This is a made-up diary. Add your own films above to be cast.':mine?'This role is yours on the cast list.':db?'Taking the role puts the name above on the public cast list, so nobody else gets this character.'+(take>1?` This is take ${take}: the whole cast was handed out once already.`:''):'No character repeats on this device.'}
function badges(){const on=S.ach.filter(a=>a.on).length;$('bdsum').textContent=`${on} of ${S.ach.length} unlocked for ${S.label.toLowerCase()}${L.sample?', from the sample diary':''}.`;
  let d='';for(let i=0;i<=96;i++){const q=i/96*Math.PI*2,k=54*(1+.055*Math.cos(q*14));d+=(i?'L':'M')+(60+Math.cos(q)*k).toFixed(1)+' '+(60+Math.sin(q)*k).toFixed(1)}
  const esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';');
  $('badges').innerHTML=[...S.ach].sort((a,b)=>b.on-a.on).map((a,i)=>{const f=a.on?['#ff8000','#00e054','#40bcf4'][i%3]:'#46535f',z=String(a.show).length>3?22:String(a.show).length>2?28:36;return`<div class="bd ${a.on?'on':''}"><svg viewBox="0 0 120 120" aria-hidden="true"><path d="${d}Z" fill="${f}"/><circle cx="60" cy="60" r="43" fill="#14181c"/><text x="60" y="${60+z*.36}" text-anchor="middle" font-size="${z}" font-family="Dela Gothic One,Arial Black" fill="${a.on?f:'#a9b8c6'}">${esc(a.show)}</text></svg><h3>${esc(a.name)}</h3><p class="sm mut">${esc(a.detail)}</p>${a.on?'':`<div class="bar"><i style="width:${Math.min(100,a.v/a.goal*100)}%"></i></div>`}</div>`}).join('')}
// Finds official posters for the films on screen, then redraws. `cast` covers the whole cast list and waits until it is near.
Object.assign(POSTERS,store.get('posters',{}));let pjob=0;
async function find(list){const need=[...new Map(list.filter(f=>POSTERS[fkey(f)]===undefined).map(f=>[fkey(f),f])).values()];for(let i=0;i<need.length;i+=16){try{const r=await api('films',{films:need.slice(i,i+16).map(f=>({n:f.film||f.n,y:f.y}))});for(const k in r.films)POSTERS[k]=r.films[k][2]}catch{return}}if(need.length)store.set('posters',POSTERS)}
async function posters(){if(!conf.films||!S?.n)return;const j=++pjob,ch=match.c,top=S.top,wall=S.E.slice(0,54);await find([ch,...top]);if(j!==pjob)return;await Promise.all([pload(ch,'w780'),...top.map(f=>pload(f,'w342'))]);role();draw();await find(wall);if(j!==pjob)return;await Promise.all(wall.map(f=>pload(f,'w185')));draw()}
async function castPosters(){for(let i=0;i<CAST.length;i+=16){const l=CAST.slice(i,i+16);await find(l);await Promise.all(l.map(c=>pload(c,'w185')));for(const c of l){const v=cards.get(c.id)?.n.querySelector('canvas');if(v)art(v.getContext('2d'),c,0,0,160,240,9)}}}
// Cards and videos wait for their posters, but never more than 8 seconds.
const ready=()=>Promise.race([posters(),new Promise(r=>setTimeout(r,8000))]);
const cards=new Map();
function castList(){if(!cards.size)for(const c of [...CAST].sort((a,b)=>hash('o'+a.id)-hash('o'+b.id))){const cv=el('canvas',{width:160,height:240}),who=el('p',{className:'who'}),n=el('div',{className:'cc'},cv,el('h3',{textContent:c.n}),el('p',{className:'mut',textContent:`${c.film}, ${c.y}`}),who);cv.setAttribute('aria-hidden','true');
    const x=cv.getContext('2d');art(x,c,0,0,160,240,9);cards.set(c.id,{n,who,c});$('cast').append(n)}
  const q=norm($('find').value),o=$('open').checked;let taken=0;const local=new Set(L.sample?[]:Object.values(assign));
  for(const[id,k]of cards){const cl=claims[id],mine=id===match.c.id;const t=cl||(local.has(id)&&!mine);if(t)taken++;k.n.className='cc'+(mine?' me':t?' taken':'');k.who.textContent=mine?(L.sample?'Sample match':'Your role'):cl?'Played by '+(String(cl.name||'someone').slice(0,24)):t?'Cast on this device':'';
    k.n.hidden=!!(q&&!norm(k.c.n+k.c.film).includes(q))||(o&&t)}
  $('castsum').textContent=`${CAST.length} characters, each handed out once. ${CAST.length-taken} roles still open.`}
function studyBtn(){const n=S.unknown.filter(u=>!TAGS[norm(u.n)+'|'+u.y]).length;$('study').hidden=$('studynote').hidden=L.sample||!n||!conf.films;$('study').textContent=`Study ${Math.min(n,240)} more film${n>1?'s':''}`;$('forget').hidden=!!L.sample}

// player
const ctx=$('cv').getContext('2d');
const time=()=>held??(performance.now()-t0)/1000;
function draw(){if(!A.length)return;ctx.setTransform(720/W,0,0,720/W,0,0);const s=A[idx],t=still?s.dur:Math.min(time(),s.dur);frame(ctx,A,idx,t);$('cv').setAttribute('aria-label',s.alt);[...$('segs').children].forEach((b,i)=>b.firstChild.firstChild.style.width=(i<idx?100:i>idx?0:t/s.dur*100)+'%')}
function go(i){if(i>=A.length){i=A.length-1;held=A[i].dur;pl()}else{i=Math.max(0,i);idx=i;t0=performance.now();if(held!==null)held=A[i].dur-.05}draw()}
function pl(){$('play').textContent=held===null?'Pause':idx===A.length-1&&held>=A[idx].dur-.1?'Replay':'Play'}
function toggle(){if(held===null)held=time();else{if(idx===A.length-1&&held>=A[idx].dur-.1){idx=0;held=0}t0=performance.now()-held*1000;held=null}pl();draw()}
if(still){held=9;$('play').hidden=true}
let vis=true;const io=new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis&&held===null)t0=performance.now()-pausedAt*1000;if(!v)pausedAt=time();vis=v});let pausedAt=0;io.observe($('cv'));
(function loop(){requestAnimationFrame(loop);if(held!==null||!vis||busy||!A.length)return;if(time()>=A[idx].dur){go(idx+1);return}draw()})();
$('cv').onclick=e=>{const r=$('cv').getBoundingClientRect();go(idx+((e.clientX-r.left)/r.width<.33?-1:1))};
$('prev').onclick=()=>go(idx-1);$('next').onclick=()=>go(idx+1);$('play').onclick=toggle;
$('cv').onkeydown=e=>{if(e.key==='ArrowLeft')go(idx-1);else if(e.key==='ArrowRight')go(idx+1);else if(e.key===' '){e.preventDefault();toggle()}};

// sharing
const cap=window.Capacitor?.isNativePlatform?.()?Capacitor.Plugins:null;let out1=null,stop=null;const fname=x=>`film-wrapped-${S.recent?'latest':S.all?'all-time':S.year}.${x}`;
function dialog(title,note){$('dt').textContent=title;$('dn').textContent=note;$('dm').replaceChildren();$('ds').hidden=$('dsh').hidden=true;$('dp').hidden=true;out1=null;if(!$('dlg').open)$('dlg').showModal()}
function result(blob,ext,node,note){out1={data:blob,filename:fname(ext)};node.src=URL.createObjectURL(blob);$('dm').replaceChildren(node);$('dp').hidden=true;$('ds').hidden=!!cap;const f=new File([blob],out1.filename,{type:blob.type});out1.file=f;$('dsh').hidden=!cap&&!navigator.canShare?.({files:[f]});$('dn').textContent=note}
$('ds').onclick=()=>{const a=el('a',{href:URL.createObjectURL(out1.data),download:out1.filename});document.body.append(a);a.click();a.remove();$('dn').textContent='Saved to your downloads. Post it as a story, reel, status or post.'};
const base64=b=>new Promise((y,n)=>{const f=new FileReader();f.onload=()=>y(f.result.split(',')[1]);f.onerror=n;f.readAsDataURL(b)});
$('dsh').onclick=async()=>{try{if(cap){const path=out1.filename,step=3e6;for(let i=0;i<out1.data.size;i+=step){const data=await base64(out1.data.slice(i,i+step));await cap.Filesystem[i?'appendFile':'writeFile']({path,data,directory:'CACHE'})}const{uri}=await cap.Filesystem.getUri({path,directory:'CACHE'});await cap.Share.share({text:caption(),files:[uri]})}
  else await navigator.share({files:[out1.file],text:caption()});$('dn').textContent='Shared.'}catch(e){if(!/abort|cancel/i.test(e.name+e.message))$('dn').textContent='Sharing did not open. '+(cap?'Please try again.':'Use Save to device instead.')}};
$('dx').onclick=()=>$('dlg').close();$('dlg').onclose=()=>{stop?.();$('dm').replaceChildren()};
$('png').onclick=async()=>{dialog('Your card','Loading posters…');await ready();const c=el('canvas',{width:W,height:H});frame(c.getContext('2d'),A,idx,A[idx].dur);c.toBlob(b=>result(b,'png',el('img',{alt:A[idx].alt}),'Story size, 1080 by 1920.'),'image/png')};
const caption=()=>`My ${S.recent?'latest films':S.all?'films so far':S.year+' in film'}: ${S.n} films${S.genres[0]?', mostly '+GENRES[S.genres[0][0]].toLowerCase():''}, ${S.ach.filter(a=>a.on).length} achievements, and I was cast as ${match.c.n} from ${match.c.film}. Who are you? ${TAIL.includes('.')?'https://'+TAIL+' ':''}#Letterboxd`;
$('cap').onclick=async()=>{try{await navigator.clipboard.writeText(caption());$('cap').textContent='Copied';setTimeout(()=>$('cap').textContent='Copy caption',1600)}catch{dialog('Your caption','Select the text to copy it.');$('dm').textContent=caption()}};
$('vid').onclick=async()=>{const type=['video/mp4;codecs=avc1.640028','video/mp4;codecs=avc1.4D0028','video/mp4','video/webm;codecs=vp9','video/webm'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t));
  if(!type){dialog('Video is not available here','This browser cannot make videos. Save the cards as images instead, or open this page in Chrome or Safari.');return}
  const set=[...A],tot=set.reduce((a,s)=>a+s.dur,0);dialog('Making your video',`Takes about ${Math.round(tot)} seconds. Keep this page open and in view.`);$('dp').hidden=false;$('dp').value=0;await ready();if(!$('dlg').open)return;busy=true;
  const c=el('canvas',{width:W,height:H}),x=c.getContext('2d');Object.assign(c.style,{width:'100%',maxHeight:'50vh',objectFit:'contain',margin:'12px 0'});frame(x,set,0,0);$('dm').append(c);
  const rec=new MediaRecorder(c.captureStream(30),{mimeType:type,videoBitsPerSecond:6e6}),ch=[];let cancelled=false,raf;const end=()=>{cancelAnimationFrame(raf);busy=false;stop=null;t0=performance.now()};
  rec.ondataavailable=e=>e.data.size&&ch.push(e.data);rec.onerror=()=>{end();dialog('That did not work','The video stopped part way. Please try again.')};
  rec.onstop=()=>{end();if(cancelled)return;const ext=type.includes('mp4')?'mp4':'webm';result(new Blob(ch,{type:type.split(';')[0]}),ext,el('video',{controls:true,playsInline:true,loop:true}),ext==='mp4'?'Ready for Instagram, WhatsApp, X or TikTok.':'Saved as WebM in this browser. Instagram wants MP4, so use Chrome or Safari for that.');$('dt').textContent='Your video is ready'};
  stop=()=>{cancelled=true;if(rec.state!=='inactive')rec.stop()};rec.start(1000);
  let s=0,at=0,last=performance.now();const step=()=>{const n=performance.now();at+=Math.min(.1,(n-last)/1000);last=n;let r=at;s=0;while(s<set.length-1&&r>=set[s].dur){r-=set[s].dur;s++}
    frame(x,set,s,Math.min(r,set[s].dur));$('dp').value=at/tot;if(at>=tot)rec.stop();else raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};

// loading an export
function years(){if(L.recent){$('year').replaceChildren(new Option('Latest films','recent'));year='recent';return}const c={};for(const e of L.log)if(e.d)c[e.d.slice(0,4)]=1;const y=Object.keys(c).sort().reverse();$('year').replaceChildren(...y.map(v=>new Option(v,v)),new Option('All time','all'));year=y[0]||'all';$('year').value=year}
async function load(files){try{say('Reading your films…');const T={};const put=(path,txt)=>{if(/(^|\/)(deleted|orphaned)\//i.test(path))return;const b=path.split('/').pop().toLowerCase();if(b==='films.csv'){if(/likes\//i.test(path))T.likes=txt}else for(const k of['diary','ratings','watched','profile'])if(new RegExp('^'+k+'( ?\\(\\d+\\)|-\\d+)?\\.csv$').test(b))T[k]=txt};
    for(const f of files){if(/\.zip$/i.test(f.name)){if(!window.JSZip)throw Error('The unzip tool did not load. Unzip the file yourself and choose diary.csv, ratings.csv and watched.csv.');const z=await JSZip.loadAsync(f);for(const e of Object.values(z.files))if(!e.dir&&/\.csv$/i.test(e.name))put(e.name,await e.async('string'))}else put(f.webkitRelativePath||f.name,await f.text())}
    const n=buildLog(T);if(!n.log.length)throw Error('No films found. Choose the Letterboxd .zip, or its diary.csv, ratings.csv or watched.csv.');
    n.sig=hash(n.log.slice(0,5).map(e=>e.n+e.d).join()).toString(36);if(n.user)delete n.sig;$('cd').close();if(!n.user&&L.recent)n.user=L.user;L=n;store.set('log',L);if(L.user)$('user').value=L.user;years();$('name').value=(L.user||'').slice(0,24);store.set('name',$('name').value);held=still?9:null;refresh('cover');pl();if(innerWidth<=640)$('stage').scrollIntoView({block:'start'});
    say(`Read ${L.log.length} entries.`+(L.diary?'':' There was no diary, so years use the date you logged each film.'))}
  catch(e){say(/zip/i.test(e.message)&&!/unzip|Letterboxd/.test(e.message)?'That .zip could not be opened. Try downloading it again.':e.message)}}
$('file').onchange=e=>{load([...e.target.files]);e.target.value=''};
const dz=$('drop');for(const ev of['dragover','dragleave','drop'])addEventListener(ev,e=>{e.preventDefault();dz.classList.toggle('over',ev==='dragover');if(ev==='drop'&&e.dataTransfer.files.length)load([...e.dataTransfer.files])});
$('sample').onclick=()=>{L=sampleLog();years();$('name').value='Sample';held=still?9:null;refresh('cover');pl();say('Playing a made-up diary.')};
$('forget').onclick=()=>{store.del('log');store.del('name');store.del('tags');TAGS={};$('sample').click();say('Your films are cleared from this browser.')};
$('year').onchange=e=>{year=e.target.value;say('');refresh('cover')};
let nt;$('name').oninput=()=>{clearTimeout(nt);nt=setTimeout(()=>{if(!L.sample)store.set('name',nm());build();role()},250)};
$('find').oninput=$('open').onchange=castList;
$('recast').onclick=()=>{const k=key();if(L.sample){(passed[k]??=[]).push(match.c.id)}else{(passed[k]??=[]).push(match.c.id);delete assign[k]}cast();build('role');role();castList();posters()};

// films the built-in guide does not know
$('study').onclick=async()=>{const b=$('study'),list=S.unknown.filter(u=>!TAGS[norm(u.n)+'|'+u.y]).sort((a,b)=>b.r-a.r).slice(0,240);b.disabled=true;try{for(let i=0;i<list.length;i+=16){b.textContent=`Studying ${Math.min(i+16,list.length)} of ${list.length}…`;const r=await api('films',{films:list.slice(i,i+16).map(f=>({n:f.n,y:f.y}))});
    for(const k in r.films){TAGS[k]=r.films[k].slice(0,2);POSTERS[k]=r.films[k][2]}}
    learned()}catch{say('The film lookup is not answering right now. Your result still uses the films it knows.')}b.disabled=false;studyBtn()};
function learned(){store.set('tags',TAGS);const k=key();if(!claims[assign[k]]?.mine)delete assign[k];refresh('genres');say(`Studied. ${S.known.length} of ${S.U.length} films now shape your result.`)}
async function api(p,body,method){const r=await fetch('/api/'+p,method||body?{method:method||'POST',headers:{'content-type':'application/json'},body:body&&JSON.stringify(body)}:{}),j=await r.json().catch(()=>({}));if(!r.ok&&r.status!==409)throw Object.assign(Error(j.error||'server'),{code:j.error||'server'});return j}

// reading a diary by username
function useLog(n){L=n;store.set('log',L);years();$('name').value=(L.user||'').slice(0,24);store.set('name',$('name').value);held=still?9:null;refresh('cover');pl();if(innerWidth<=640)$('stage').scrollIntoView({block:'start'})}
const WHY={'signed-out':'Your Letterboxd connection has ended. Please connect again.','not-found':'No Letterboxd member has that username. Check the spelling.',username:'That does not look like a Letterboxd username.',blocked:'Letterboxd did not let us read that diary just now. Try again in a minute, or use your history file.',letterboxd:'Letterboxd is not answering right now. Try again in a minute.'};
// A username adds that member's newest films to a history already on this device, so the file is only ever needed once.
const ekey=e=>norm(e.n)+'|'+e.y+'|'+(e.d||'');
function addNew(r,u){const old=!L.sample&&(L.user||'').toLowerCase()===u?L:null;if(!old)return{n:{log:r.log,diary:true,user:u,recent:true},added:r.log.length};
  const have=new Set(old.log.map(ekey)),fresh=r.log.filter(e=>!have.has(ekey(e))),ids=new Set(fresh.map(e=>norm(e.n)+'|'+e.y));return{n:{...old,diary:true,log:[...fresh,...old.log.filter(e=>e.d||!ids.has(norm(e.n)+'|'+e.y))]},added:fresh.length}}
const PITCH=()=>conf.oauth?'Letterboxd asks you to approve, then your whole diary comes straight here.':'Letterboxd signs you in and hands you your films as one file. You only do it once, and we never see your password.';
function nudge(){const f=$('full'),hot=!!L.recent,has=!L.sample&&!hot;f.classList.toggle('hot',hot);$('disc').hidden=!conf.user;$('have').hidden=!!conf.user;$('exp').textContent=conf.user?'Update my films':has?'Connect again':'Connect with Letterboxd';
  if(conf.oauth){$('exp').href='/api/login';$('exp').removeAttribute('target')}
  $('fullh').textContent=hot?`This is only your latest ${L.log.length} films`:conf.user?'Connected as '+conf.user:has?'Your full history is here':'Get your whole year';
  $('fullp').textContent=hot?'Connect to get your whole year. '+PITCH():conf.user?'Update any time to bring in what you watched since.':has?'Use Quick look any time to add your newest films. Connect again only if you edited older ones.':PITCH();
  if(hot)$('segs').before(f);else $('outb').prepend(f)}
// Opens the picker in the Downloads folder where the browser allows it.
async function pickFile(){if(window.showOpenFilePicker&&!cap){try{const h=await showOpenFilePicker({startIn:'downloads',multiple:true,types:[{description:'Letterboxd file',accept:{'application/zip':['.zip'],'text/csv':['.csv']}}]});$('cd').close();load(await Promise.all(h.map(x=>x.getFile())));return}catch(e){if(e.name==='AbortError')return}}$('file').click()}
$('have').onclick=$('cpick').onclick=pickFile;$('cx').onclick=()=>$('cd').close();
// the animated guide
const kind=/iphone|ipad/i.test(navigator.userAgent)||(/mac/i.test(navigator.platform)&&navigator.maxTouchPoints>1)?'ios':/android/i.test(navigator.userAgent)?'android':'desktop',gc=$('gcv').getContext('2d');let gi=0,gfrom=0,gt=0,gl=0,gh=false;
$('gs').replaceChildren(...guideText(kind).map((s,i)=>el('li',{},el('button',{type:'button',onclick:()=>{gi=i;gt=0;gdraw()}},el('b',{textContent:i+1}),el('span',{textContent:s})))));
function gdraw(){guide(gc,gi,still?GUIDE_STEP-.4:gt,kind==='desktop');[...$('gs').querySelectorAll('button')].forEach((b,i)=>{b.classList.toggle('on',i===gi);i===gi?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')})}
function gloop(n){if(!$('cd').open)return;requestAnimationFrame(gloop);const d=Math.min(.1,(n-gl)/1000);gl=n;if(gh||still)return;gt+=d;if(gt>GUIDE_STEP){gt=0;gi=gi===4?gfrom:gi+1}gdraw()}
function openGuide(at=0){gi=gfrom=at;gt=0;gh=false;$('gp').textContent='Pause';$('gp').hidden=still;$('copen').classList.toggle('dim',at>0);$('cpick').classList.toggle('dim',!at);if(!$('cd').open)$('cd').showModal();gl=performance.now();gdraw();requestAnimationFrame(gloop)}
$('gp').onclick=()=>{gh=!gh;$('gp').textContent=gh?'Play':'Pause'};
// Once Letterboxd is open, the guide waits on "choose my file" for when they come back.
$('copen').onclick=()=>setTimeout(()=>{gi=gfrom=3;gt=0;$('cdt').textContent='Finish connecting';$('copen').classList.add('dim');$('cpick').classList.remove('dim')},400);
$('exp').onclick=e=>{if(conf.user){e.preventDefault();pull()}else if(!conf.oauth){e.preventDefault();$('cdt').textContent='How to connect';openGuide()}};
$('disc').onclick=async()=>{try{await api('logout',{})}catch{}conf.user=null;$('forget').click()};
async function pull(){say('Reading your whole diary…');const log=[];let c='',u='';try{do{const r=await api('diary'+(c?'?cursor='+encodeURIComponent(c):''));log.push(...r.log);u=r.user;c=r.next;say(`Reading your diary: ${log.length} films…`)}while(c&&log.length<20000);
    if(!log.length){say('Your diary has no films in it yet.');return}for(const e of log){if(e.g)TAGS[norm(e.n)+'|'+e.y]=[e.g,e.dir];delete e.g;delete e.dir}store.set('tags',TAGS);useLog({log,diary:true,user:u});say(`Read all ${log.length} diary entries.`)}
  catch(e){if(e.code==='signed-out')conf.user=null;nudge();say(WHY[e.code]||'Something went wrong. Please try again.')}}
$('userform').onsubmit=async e=>{e.preventDefault();const u=$('user').value.trim().replace(/^@/,'').replace(/^(https?:\/\/)?(www\.)?letterboxd\.com\//i,'').split('/')[0].toLowerCase();if(!u){$('user').focus();return}$('usergo').disabled=true;say('Reading your diary…');
  try{const r=await api('diary?u='+encodeURIComponent(u));if(!r.log.length)say('That diary has no public films in it yet.');else{const{n,added}=addNew(r,u);useLog(n);say(n.recent?`Read your latest ${n.log.length} films.`:added?`Added ${added} new film${added>1?'s':''}. You now have ${n.log.length} in all.`:`You are up to date with ${n.log.length} films.`)}}
  catch(e){say(WHY[e.code]||'Something went wrong. Check your connection and try again.')}$('usergo').disabled=false};

// shared cast list
const setClaims=r=>{take=r.take;claims={};for(const x of r.roles)if(!claims[x.id]?.mine)claims[x.id]=x};
async function sync(){try{setClaims(await api('cast'))}catch{return}if(!match)return;const was=match.c.id;if(!L.sample){const mine=Object.keys(claims).find(i=>claims[i].mine&&claims[i].period===year);if(mine?mine!==was:others().has(was)){if(!mine)delete assign[key()];cast();build();if(!mine)say('Your last match was taken by someone, so you have a new one.')}}role();castList()}
$('claim').onclick=async()=>{const b=$('claim'),id=match.c.id;b.disabled=true;$('claimnote').textContent='Taking the role…';try{const r=await api('cast',{id,name:nm(),period:year});setClaims(r);
    if(!r.ok){(passed[key()]??=[]).push(id);delete assign[key()];cast();build('role');role();castList();$('claimnote').textContent='Someone just took that role, so here is your next best match.'}else{role();castList()}}
  catch(e){$('claimnote').textContent=e.code==='limit'?'You already hold 12 roles. Give them up to take another.':'The cast list is not answering. Please try again.'}b.disabled=false};
$('give').onclick=async()=>{try{setClaims(await api('cast',null,'DELETE'));role();castList();$('claimnote').textContent='Your roles are open again and your name is off the list.'}catch{$('claimnote').textContent='The cast list is not answering. Please try again.'}};

const boot=()=>{$('name').value=L.sample?'Sample':store.get('name','');years();refresh('cover');if(!L.sample&&L.user)$('user').value=L.user;if(L.sample)say('Playing a made-up diary until you add yours.')};
boot();
document.fonts?.load('80px "Dela Gothic One"','Aa1').then(()=>document.fonts.load('800 40px Figtree','Aa1')).then(()=>{draw()}).catch(()=>{});
(async()=>{try{conf=await api('config')}catch{}studyBtn();posters();if(conf.films){const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();castPosters()}},{rootMargin:'600px'});o.observe($('cast'))}nudge();const h=location.hash;if(h)history.replaceState(null,'',location.pathname);await sync();if(h==='#connected'&&conf.user)pull();else if(h==='#connect-failed')say('Connecting to Letterboxd did not finish. Please try again.')})();
addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});

// installing
let ask=null;const ios=/iphone|ipad/i.test(navigator.userAgent)||(/mac/i.test(navigator.platform)&&navigator.maxTouchPoints>1);
$('apphow').textContent=ios?'In Safari, tap Share, then Add to Home Screen. It opens full screen like any other app.':'Install it from your browser menu and it opens full screen like any other app.';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('install').hidden=false;$('apphow').textContent='One tap, no app store.'});
$('install').onclick=async()=>{ask?.prompt();await ask?.userChoice;$('install').hidden=true};
if(cap||matchMedia('(display-mode:standalone)').matches||navigator.standalone)$('app').hidden=true;
navigator.serviceWorker?.register('/sw.js').catch(()=>{});
}
