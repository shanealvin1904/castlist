{
const $=i=>document.getElementById(i),store={get(k,d){try{return JSON.parse(localStorage.getItem('lbw-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('lbw-'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem('lbw-'+k)}catch{}}};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let take=1;
TAGS=store.get('tags3',{});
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
for(const k of['tags','posters','tags2','posters2'])store.del(k);
const nm=()=>$('name').value.trim();
function build(jump){if(!S||!S.n)return;const cur=A[idx]?.id;A=story(S,nm(),match.c,evidence(S,match));idx=Math.max(0,A.findIndex(a=>a.id===(jump||cur)));
  $('segs').replaceChildren(...A.map((s,i)=>{const b=el('button',{type:'button',onclick:()=>go(i)},el('i',{},el('b')));b.setAttribute('aria-label',`Card ${i+1}: ${s.alt}`);return b}));if(jump)go(idx);else{draw();sync2()}}
// A real friend, by username: their latest public films against yours.
let pal2=store.get('friend');
function friendly(){S.friend=null;if(!pal2||L.sample||!S.n)return;const F=stats({log:pal2.log},'recent');if(F.n&&F.known.length)S.friend={name:pal2.name,...matchPct(S,F)}}
$('frform').onsubmit=async e=>{e.preventDefault();const u=$('fr').value.trim().replace(/^@/,'').replace(/^(https?:\/\/)?(www\.)?letterboxd\.com\//i,'').split('/')[0].toLowerCase(),n=$('frnote');if(!u){pal2=null;store.del('friend');refresh('buddy');n.textContent='Friend removed.';return}
  if(L.sample){n.textContent='Add your own films first, then compare.';return}$('frgo').disabled=true;n.textContent='Reading their latest films…';try{const r=await api('diary?u='+encodeURIComponent(u));if(!r.log.length)n.textContent='They have no public films in their diary yet.';else{const F=stats({log:r.log},'recent'),q=F.unknown.filter(x=>!TAGS[norm(x.n)+'|'+x.y]).slice(0,48);for(let i=0;i<q.length;i+=10){const a=await api('films',{films:q.slice(i,i+10).map(f=>({n:f.n,y:f.y}))});for(const k in a.films){TAGS[k]=a.films[k].slice(0,2);POSTERS[k]=a.films[k][2]}}store.set('tags3',TAGS);
      pal2={name:u.slice(0,24),log:r.log};store.set('friend',pal2);refresh('match');n.textContent=S.friend?`You and ${pal2.name} are a ${S.friend.pct}% match, going by their latest ${S.friend.n} films. It is now a card in your story.`:'Could not place enough of their films to compare.'}}catch(x){n.textContent=WHY[x.code]||'Something went wrong. Please try again.'}$('frgo').disabled=false};
let pals=store.get('pals',{});
function refresh(jump){S=stats(L,year);S.palN=pals[key()]||0;friendly();if(!S.n){say(`No films with a ${year} date in this export. Try another year.`);return}cast();build(jump);role();badges();castList();studyBtn();nudge();posters()}
function role(){$('role').hidden=!!L.sample;const c=match.c,x=$('rolecv').getContext('2d');x.setTransform(.6,0,0,.6,0,0);art(x,c,0,0,1000,1000,9);
  $('rolefor').textContent=(nm()||'You')+(L.sample?', in the sample diary, plays':', your part is');$('rolename').textContent=c.n;$('rolefilm').textContent=`${c.film}, ${c.y}${actor(c)?'. Played by '+actor(c):''}`;$('rolewhy').textContent=c.why;$('roleev').replaceChildren(...evidence(S,match).map(e=>el('li',{textContent:e})));
  const mine=!L.sample&&claims[c.id]?.mine&&claims[c.id].period===year;$('give').hidden=L.sample||!Object.values(claims).some(c=>c.mine);$('claim').hidden=L.sample||!db||mine;$('recast').hidden=!!mine;
  $('claimnote').textContent=L.sample?'This is a made-up diary. Add your own films above to be cast.':mine?'This role is yours on the cast list.':db?'Taking the role puts the name above on the public cast list, so nobody else gets this character.'+(take>1?` This is take ${take}: the whole cast was handed out once already.`:''):'No character repeats on this device.'}
// Nothing counts as earned until there are real films. The sample diary only shows what there is to win.
const isSample=()=>!!L.sample,ACH=()=>L.sample?S.ach.map(a=>({...a,on:false,v:0,show:'?',name:a.id==='count'?'Film counter':a.name,detail:explain(S,a).what})):S.ach;
function badges(){const all=ACH(),on=all.filter(a=>a.on).length;$('bdsum').textContent=L.sample?`None unlocked yet. Add your films above and see which of these ${all.length} you have earned.`:`${on} of ${all.length} unlocked for ${S.label.toLowerCase()}.`;$('bdtap').hidden=!!L.sample;
  let d='';for(let i=0;i<=96;i++){const q=i/96*Math.PI*2,k=54*(1+.055*Math.cos(q*14));d+=(i?'L':'M')+(60+Math.cos(q)*k).toFixed(1)+' '+(60+Math.sin(q)*k).toFixed(1)}
  scallop=d;$('badges').replaceChildren(...[...all].sort((a,b)=>b.on-a.on).map(a=>{const b=el('button',{type:'button',className:'bd'+(a.on?' on':''),onclick:()=>openAch(a.id)});b.innerHTML=medal(a);b.append(el('strong',{textContent:a.name}),el('span',{className:'sm mut',textContent:a.detail}));if(!a.on&&!L.sample)b.append(meter(a));return b}))}
let scallop='',paused=false,adid='';
const esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),tint=a=>a.on?['#ff8000','#00e054','#40bcf4'][S.ach.filter(x=>x.on).indexOf(a)%3]:'#46535f';
const medal=a=>{const f=tint(a),z=String(a.show).length>3?22:String(a.show).length>2?28:36;return`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="${scallop}Z" fill="${f}"/><circle cx="60" cy="60" r="43" fill="#14181c"/><text x="60" y="${60+z*.36}" text-anchor="middle" font-size="${z}" font-family="Dela Gothic One,Arial Black" fill="${a.on?f:'#a9b8c6'}">${esc(a.show)}</text></svg>`};
const meter=a=>{const i=el('i');i.style.width=Math.min(100,a.v/a.goal*100)+'%';return el('span',{className:'bar'},i)};
// Tap an achievement: what it means, how you earned it, and the films behind it.
async function openAch(id){const a=ACH().find(x=>x.id===id);if(!a)return;const no=isSample(),x=no?{what:a.detail,how:'Add your films to see if you have earned it.',films:[]}:explain(S,a),max=12;adid=id;if(held===null){paused=true;toggle()}
  $('am').innerHTML=medal(a);$('am').className=a.on?'on':'';$('at').textContent=a.name;$('as').textContent=a.on?'Unlocked':'Not unlocked yet';$('as').style.color=a.on?tint(a):'';$('aw').textContent=x.what;$('ah').textContent=x.how;$('ab').replaceChildren(...(a.on||no?[]:[meter(a)]));
  const L=x.films.slice(0,max),tiles=L.map(f=>el('li',{},el('div',{className:'ph'},el('b',{textContent:f.n})),el('span',{textContent:f.n+(f.r?` ★\u00a0${f.r}`:'')})));$('afh').textContent=L.length?x.head:'';$('afh').hidden=$('af').hidden=!L.length;$('af').replaceChildren(...tiles);$('amore').textContent=x.films.length>max?`And ${x.films.length-max} more.`:'';
  if(!$('ad').open)$('ad').showModal();$('ad').scrollTop=0;if(!L.length||!conf.films)return;await find(L);if(adid!==id)return;L.forEach((f,i)=>{const u=purl(f,'w185');if(u){const im=el('img',{src:u,alt:''});im.onload=()=>tiles[i].firstChild.replaceChildren(im)}})}
$('ax').onclick=()=>$('ad').close();$('ad').onclick=e=>{if(e.target===$('ad'))$('ad').close()};$('ad').onclose=()=>{adid='';if(paused&&held!==null)toggle();paused=false};
// Finds official posters for the films on screen, then redraws. `cast` covers the whole cast list and waits until it is near.
Object.assign(POSTERS,store.get('posters3',{}));let pjob=0;
async function find(list){const need=[...new Map(list.filter(f=>POSTERS[fkey(f)]===undefined).map(f=>[fkey(f),f])).values()];for(let i=0;i<need.length;i+=10){try{const r=await api('films',{films:need.slice(i,i+10).map(f=>({n:f.film||f.n,y:f.y,g:f.film?f.g:(look(f.n,f.y)?.g||'')}))});for(const k in r.films)POSTERS[k]=r.films[k][2]}catch{return}}if(need.length)store.set('posters3',POSTERS)}
const fload=(c,big)=>iload(face(c.id).p,big==='max'?'original':big?'w1280':'w300');
async function posters(){if(!conf.films||!S?.n)return;const j=++pjob,ch=match.c,top=S.top,wall=wallOf(S);fload(ch,1).then(()=>{if(j===pjob){role();draw()}});await find(top);if(j!==pjob)return;await Promise.all([fload(ch,1),S.bud&&fload(S.bud.c,1),...top.map(f=>pload(f,'w780'))]);role();draw();await Promise.all([0,1,2,3].map(async q=>{for(let i=q*16;i<wall.length;i+=64){const l=wall.slice(i,i+16);await find(l);if(j!==pjob)return;await Promise.all(l.map(f=>pload(f,'w185')));draw()}}))}
async function castPosters(){for(let i=0;i<CAST.length;i+=16){const l=CAST.slice(i,i+16);await Promise.all(l.map(c=>fload(c)));for(const c of l){const v=cards.get(c.id)?.n.querySelector('canvas');if(v)art(v.getContext('2d'),c,0,0,160,240,9)}}}
// Cards and videos wait for their posters, but never more than 15 seconds.
const ready=()=>Promise.race([posters().then(()=>Promise.all([fload(match.c,'max'),S.bud&&fload(S.bud.c,'max'),...S.top.map(f=>pload(f,'original')),...(S.U.length>90?[]:wallOf(S)).map(f=>pload(f,'w342'))])),new Promise(r=>setTimeout(r,15000))]);
const cards=new Map();
function castList(){if(!cards.size)for(const c of [...CAST].sort((a,b)=>hash('o'+a.id)-hash('o'+b.id))){const cv=el('canvas',{width:160,height:240}),who=el('p',{className:'who'}),n=el('div',{className:'cc'},cv,el('h3',{textContent:c.n}),el('p',{className:'mut',textContent:`${c.film}, ${c.y}`}),who);cv.setAttribute('aria-hidden','true');
    const x=cv.getContext('2d');art(x,c,0,0,160,240,9);cards.set(c.id,{n,who,c});$('cast').append(n)}
  const q=norm($('find').value),o=$('open').checked;let taken=0;const local=new Set(L.sample?[]:Object.values(assign));
  for(const[id,k]of cards){const cl=claims[id],mine=id===match.c.id;const t=cl||(local.has(id)&&!mine);if(t)taken++;k.n.className='cc'+(mine&&!L.sample?' me':t?' taken':'');k.who.textContent=mine&&!L.sample?'Your role':cl?'Played by '+(String(cl.name||'someone').slice(0,24)):t?'Cast on this device':'';
    k.n.hidden=!!(q&&!norm(k.c.n+k.c.film).includes(q))||(o&&t)}
  $('castsum').textContent=`${CAST.length} characters, each handed out once. ${CAST.length-taken} roles still open.`}
function studyBtn(){const n=S.unknown.filter(u=>!TAGS[norm(u.n)+'|'+u.y]).length;$('study').hidden=$('studynote').hidden=L.sample||!n||!conf.films;$('study').textContent=`Study ${Math.min(n,240)} more film${n>1?'s':''}`;$('forget').hidden=!!L.sample}

// player
const ctx=$('cv').getContext('2d');
const time=()=>held??(performance.now()-t0)/1000;
function draw(){if(!A.length)return;ctx.setTransform(720/W,0,0,720/W,0,0);const s=A[idx],t=still?s.dur:Math.min(time(),s.dur);LIVE=true;frame(ctx,A,idx,t);LIVE=false;$('cv').setAttribute('aria-label',s.alt);[...$('segs').children].forEach((b,i)=>b.firstChild.firstChild.style.width=(i<idx?100:i>idx?0:t/s.dur*100)+'%')}
// Two stories with the same cards share one soundtrack.
const beatOf=A=>(own?.key||'')+A.map(s=>s.id+s.dur+(s.beats||'')).join();
// The built-in track, or the person's own song arranged to the same length. The last arrangement is kept.
let own=null,fitted=null;async function music(A,sr){if(!own)return soundtrack(A,sr);const k=beatOf(A)+sr;if(fitted?.k!==k)fitted={k,b:fitSong(own.buf,A,sr)};return fitted.b}
// Sound is off until asked for, as browsers require. It follows the story wherever you tap.
let ac=null,src=null,sb=null,sbA=null,s0=0,son=false;
const at0=()=>A.slice(0,idx).reduce((a,s)=>a+s.dur,0)+Math.min(time(),A[idx]?.dur||0);
async function sync2(){if(!son||!ac)return;const run=held===null&&vis&&!busy&&!still;if(src&&run&&sbA===beatOf(A)&&Math.abs(ac.currentTime-s0-at0())<.15)return;try{src?.stop()}catch{}src=null;if(!run)return;
  const sig=beatOf(A);if(sbA!==sig){const b=await music(A,ac.sampleRate);if(sig!==beatOf(A))return sync2();sb=b;sbA=sig;if(held!==null||busy||!son)return}
  const o=at0();if(o>=sb.duration)return;src=ac.createBufferSource();src.buffer=sb;src.connect(ac.destination);s0=ac.currentTime-o;src.start(0,o)}
$('snd').hidden=still||!window.AudioContext;$('snd').onclick=async()=>{son=!son;$('snd').textContent=son?'Sound off':'Sound on';if(son){ac??=new AudioContext();await ac.resume();if(held!==null&&idx===A.length-1){idx=0;held=null;t0=performance.now();pl()}}else{try{src?.stop()}catch{}src=null}sync2()};
// Your own song: opened and arranged on this device only.
const songSay=t=>{$('songn').textContent=t;$('songn').hidden=!t};
function songUi(){$('share').classList.toggle('own',!!own);$('nosong').hidden=!own;$('song').textContent=own?'Change song':'Use my own song'}
async function useSong(f,name,quiet){songSay(quiet?'':'Fitting your song to the story…');await new Promise(r=>setTimeout(r,40));let buf;try{if(f.size>8e7)throw 0;buf=await new OfflineAudioContext(2,48000,48000).decodeAudioData(await f.arrayBuffer());if(buf.duration<5)throw 0}catch{songSay(quiet?'':'That file could not be played. Try an MP3, M4A or WAV that is longer than five seconds.');return false}
  own={buf,key:name+f.size+'|'};songUi();songSay(`${name.replace(/\.[a-z0-9]+$/i,'').slice(0,60)} plays in your story and video. It stays on this device.`);sync2();return true}
$('song').hidden=!window.AudioContext;$('song').onclick=()=>$('songf').click();
$('songf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||!await useSong(f,f.name))return;songKeep(f);if(!son&&!still)$('snd').onclick()};
$('nosong').onclick=()=>{own=fitted=null;songKeep(null);songUi();songSay('');sync2()};
songSaved().then(x=>x&&!own&&useSong(x.file,x.name,true));
function go(i){if(i>=A.length){i=A.length-1;held=A[i].dur;pl()}else{i=Math.max(0,i);idx=i;t0=performance.now();if(held!==null)held=A[i].dur-.05}draw();sync2()}
function pl(){$('play').textContent=held===null?'Pause':idx===A.length-1&&held>=A[idx].dur-.1?'Replay':'Play'}
function toggle(){if(held===null)held=time();else{if(idx===A.length-1&&held>=A[idx].dur-.1){idx=0;held=0}t0=performance.now()-held*1000;held=null}pl();draw();sync2()}
if(still){held=9;$('play').hidden=true}
let vis=true;const io=new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis&&held===null)t0=performance.now()-pausedAt*1000;if(!v)pausedAt=time();vis=v;sync2()});let pausedAt=0;io.observe($('cv'));
(function loop(){requestAnimationFrame(loop);if(held!==null||!vis||busy||!A.length)return;if(time()>=A[idx].dur){go(idx+1);return}draw()})();
$('cv').onclick=e=>{const r=$('cv').getBoundingClientRect();if(A[idx]?.id==='pal'){const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(x>.16&&x<.84&&y>.08&&y<.9){const k=key();S.palN=pals[k]=(pals[k]||0)+1;store.set('pals',pals);build('pal');return}}if(A[idx]?.id==='badges'){const x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H,h=(S.hit||[]).find(b=>Math.abs(b.x-x)<b.r&&Math.abs(b.y-y)<200);if(h)return openAch(h.id)}go(idx+((e.clientX-r.left)/r.width<.33?-1:1))};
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
$('png').onclick=async()=>{dialog('Your card','Checking your numbers and loading posters…');await settle();await ready();const c=el('canvas',{width:W*2,height:H*2}),g=c.getContext('2d');g.scale(2,2);g.imageSmoothingQuality='high';frame(g,A,idx,A[idx].dur);c.toBlob(b=>result(b,'png',el('img',{alt:A[idx].alt}),'4K story size, 2160 by 3840.'),'image/png')};
const caption=()=>`My ${S.recent?'latest films':S.all?'films so far':S.year+' in film'}: ${S.n} films${S.genres[0]?', mostly '+GENRES[S.genres[0][0]].toLowerCase():''}, ${S.ach.filter(a=>a.on).length} achievements, and I was cast as ${match.c.n} from ${match.c.film}. Who are you? ${TAIL.includes('.')?'https://'+TAIL+' ':''}#Letterboxd`;
$('cap').onclick=async()=>{try{await navigator.clipboard.writeText(caption());$('cap').textContent='Copied';setTimeout(()=>$('cap').textContent='Copy caption',1600)}catch{dialog('Your caption','Select the text to copy it.');$('dm').textContent=caption()}};
// Builds the video frame by frame at exactly 60 a second, so a slow phone takes longer but never drops frames.
const FPS=60;
// Tries the chosen quality first, then steps down to what this device can encode. k is the scale over 1080x1920.
const HD=[{k:2,name:'4K',codecs:['avc1.640034','avc1.4D4034','avc1.640033'],rate:32e6},{k:4/3,name:'1440p',codecs:['avc1.640033','avc1.640034'],rate:18e6},{k:1,name:'1080p',codecs:['avc1.64002A','avc1.4D402A','avc1.42002A'],rate:12e6}];
async function encoder(best){if(!window.VideoEncoder||!window.Mp4Muxer)return null;for(const q of HD.slice(best?0:2))for(const codec of q.codecs)for(const bitrate of[q.rate,q.rate/2]){const c={codec,width:W*q.k,height:H*q.k,bitrate,framerate:FPS,avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(c)).supported)return{conf:c,k:q.k,name:q.name}}catch{}}return null}
// Encodes the soundtrack. Phones and most computers use AAC; the rest get Opus.
async function audioTrack(A){if(!window.AudioEncoder||!window.AudioContext)return null;for(const[codec,mux,bitrate]of[['mp4a.40.2','aac',256000],['mp4a.40.2','aac',160000],['opus','opus',192000]]){const c={codec,sampleRate:48000,numberOfChannels:2,bitrate};try{if(!(await AudioEncoder.isConfigSupported(c)).supported)continue;const b=await music(A,48000),out=[];let bad=null;const e=new AudioEncoder({output:(k,m)=>out.push([k,m]),error:x=>bad=x});e.configure(c);
      const L=b.getChannelData(0),R=b.getChannelData(1),N=4800;for(let i=0;i<b.length;i+=N){const n=Math.min(N,b.length-i),d=new Float32Array(n*2);d.set(L.subarray(i,i+n));d.set(R.subarray(i,i+n),n);const a=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/48000*1e6),data:d});e.encode(a);a.close()}
      await e.flush();e.close();if(bad||!out.length)continue;return{mux,out}}catch{}}return null}
async function encode(conf,set,tot,c,x){const snd=await audioTrack(set),target=new Mp4Muxer.ArrayBufferTarget(),mux=new Mp4Muxer.Muxer({target,...(snd?{audio:{codec:snd.mux,sampleRate:48000,numberOfChannels:2}}:{}),video:{codec:'avc',width:conf.width,height:conf.height,frameRate:FPS},fastStart:'in-memory'});let bad=null,off=false;
  const enc=new VideoEncoder({output:(k,m)=>mux.addVideoChunk(k,m),error:e=>bad=e});enc.configure(conf);stop=()=>off=true;const n=Math.round(tot*FPS),began=performance.now();let s=0,from=0;
  try{for(let i=0;i<n;i++){const at=i/FPS;while(s<set.length-1&&at-from>=set[s].dur){from+=set[s].dur;s++}frame(x,set,s,Math.min(at-from,set[s].dur));const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});enc.encode(f,{keyFrame:i%(FPS*2)===0});f.close();
      while(enc.encodeQueueSize>6&&!bad&&!off)await new Promise(r=>setTimeout(r,4));if(bad)throw bad;if(off)return null;
      if(i%6===0){$('dp').value=i/n;if(i%60===0&&i>90)$('dn').textContent=`About ${Math.max(1,Math.ceil((performance.now()-began)/i*(n-i)/1000))} seconds left. Keep this page open.`;await new Promise(r=>setTimeout(r))}}
    await enc.flush();if(bad)throw bad;for(const[k,m]of snd?.out||[])mux.addAudioChunk(k,m);mux.finalize();return new Blob([target.buffer],{type:'video/mp4'})}finally{if(enc.state!=='closed')enc.close();stop=null}}
$('vid').onclick=async()=>{const type=['video/mp4;codecs=avc1.640028','video/mp4;codecs=avc1.4D0028','video/mp4','video/webm;codecs=vp9','video/webm'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t));
  const exact=await encoder($('q').value==='4k');if(!type&&!exact){dialog('Video is not available here','This browser cannot make videos. Save the cards as images instead, or open this page in Chrome or Safari.');return}
  dialog('Making your video','Checking your numbers first, so the video matches the preview…');await settle();if(!$('dlg').open)return;const set=[...A],tot=set.reduce((a,s)=>a+s.dur,0);dialog('Making your video',exact?'Drawing every frame. Keep this page open.':`Takes about ${Math.round(tot)} seconds. Keep this page open and in view.`);$('dp').hidden=false;$('dp').value=0;await ready();if(!$('dlg').open)return;busy=true;sync2();
  const z=exact?.k||1,c=el('canvas',{width:W*z,height:H*z}),x=c.getContext('2d',{alpha:false});x.scale(z,z);x.imageSmoothingQuality='high';Object.assign(c.style,{width:'100%',maxHeight:'50vh',objectFit:'contain',margin:'12px 0'});frame(x,set,0,0);$('dm').append(c);
  if(exact){try{const b=await encode(exact.conf,set,tot,c,x);busy=false;t0=performance.now();if(b){result(b,'mp4',el('video',{controls:true,playsInline:true,loop:true}),`${exact.name}, 60 frames a second, ${Math.round(b.size/1e6)} MB.`+($('q').value==='4k'&&exact.k<2?' This device cannot make 4K, so this is the sharpest it can do.':exact.k===2?' Instagram and WhatsApp shrink videos after you post, so keep this file as your best copy.':''));$('dt').textContent='Your video is ready'}return}catch{if(!type){busy=false;dialog('That did not work','The video stopped part way. Please try again.');return}c.width=W;c.height=H;$('dp').value=0;$('dn').textContent=`Takes about ${Math.round(tot)} seconds. Keep this page open and in view.`}}
  const strm=c.captureStream(FPS);let ra=null;try{const b=await music(set,48000);ra=new AudioContext({sampleRate:48000});await ra.resume();const n=ra.createBufferSource(),q=ra.createMediaStreamDestination();n.buffer=b;n.connect(q);strm.addTrack(q.stream.getAudioTracks()[0]);n.start()}catch{}
  const rec=new MediaRecorder(strm,{mimeType:type,videoBitsPerSecond:12e6}),ch=[];let cancelled=false,raf;const end=()=>{cancelAnimationFrame(raf);busy=false;stop=null;t0=performance.now()};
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
    setTimeout(study,50);say(`Read ${L.log.length} entries. Studying them now…`+(L.diary?'':' There was no diary, so years use the date you logged each film.'))}
  catch(e){say(/zip/i.test(e.message)&&!/unzip|Letterboxd/.test(e.message)?'That .zip could not be opened. Try downloading it again.':e.message)}}
$('file').onchange=e=>{load([...e.target.files]);e.target.value=''};
const dz=$('drop');for(const ev of['dragover','dragleave','drop'])addEventListener(ev,e=>{e.preventDefault();dz.classList.toggle('over',ev==='dragover');if(ev==='drop'&&e.dataTransfer.files.length)load([...e.dataTransfer.files])});
$('sample').onclick=()=>{L=sampleLog();years();$('name').value='Sample';held=still?9:null;refresh('cover');pl();say('Playing a made-up diary.')};
$('forget').onclick=()=>{pal2=null;store.del('friend');$('fr').value='';$('frnote').textContent='';store.del('log');store.del('name');store.del('tags3');TAGS={};$('sample').click();say('Your films are cleared from this browser.')};
$('year').onchange=e=>{year=e.target.value;say('');refresh('cover')};
let nt;$('name').oninput=()=>{clearTimeout(nt);nt=setTimeout(()=>{if(!L.sample)store.set('name',nm());build();role()},250)};
$('find').oninput=$('open').onchange=castList;
$('recast').onclick=()=>{const k=key();if(L.sample){(passed[k]??=[]).push(match.c.id)}else{(passed[k]??=[]).push(match.c.id);delete assign[k]}cast();build('role');role();castList();posters()};

// films the built-in guide does not know
let studying=0;
let studied=Promise.resolve();
const study=keep=>studied=lookup(keep).catch(()=>{});
// A card or a video waits for this, then uses the very cards the preview is showing.
async function settle(){for(let n=0;n<4;n++){const p=studied;await p;if(p===studied)break}if(!L.sample&&conf.films&&S.unknown.some(u=>!TAGS[norm(u.n)+'|'+u.y]))await study(true)}
async function lookup(keep){const me=++studying,b=$('study'),log=L,list=S.unknown.filter(u=>!TAGS[norm(u.n)+'|'+u.y]).sort((a,b)=>b.r-a.r).slice(0,640);if(!list.length||L.sample)return;b.disabled=true;let done=0;
  const one=async l=>{const r=await api('films',{films:l.map(f=>({n:f.n,y:f.y}))});for(const k in r.films){TAGS[k]=r.films[k].slice(0,2);POSTERS[k]=r.films[k][2]}done+=l.length;if(me===studying)b.textContent=`Studying ${Math.min(done,list.length)} of ${list.length} films…`};
  const jobs=[];for(let i=0;i<list.length;i+=10)jobs.push(list.slice(i,i+10));let bad=0;await Promise.all([0,1,2].map(async()=>{while(jobs.length&&bad<3&&me===studying&&log===L)try{await one(jobs.shift())}catch{bad++}}));
  b.disabled=false;if(me!==studying||log!==L)return;store.set('posters3',POSTERS);if(done)learned(keep===true);else{say('The film lookup is not answering right now. Your result still uses the films it knows.');studyBtn()}}
$('study').onclick=()=>study();
function learned(keep){store.set('tags3',TAGS);const k=key();if(!keep&&!claims[assign[k]]?.mine){delete assign[k];passed[k]=passed[k]||[]}refresh();say(`Studied. ${S.known.length} of ${S.U.length} films now shape your result.`)}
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
function gloop(n){if(!$('cd').open)return;requestAnimationFrame(gloop);const d=Math.min(.1,(n-gl)/1000);gl=n;if(gh||still)return;gt+=d;if(gt>GUIDE_STEP){gt=0;gi=gi===5?gfrom:gi+1}gdraw()}
function openGuide(at=0){gi=gfrom=at;gt=0;gh=false;$('gp').textContent='Pause';$('gp').hidden=still;$('ctip').hidden=kind==='desktop';$('copen').classList.toggle('dim',at>0);$('cpick').classList.toggle('dim',!at);if(!$('cd').open)$('cd').showModal();gl=performance.now();gdraw();requestAnimationFrame(gloop)}
// The export button is only on Letterboxd's website, never in its app. On Android the app can grab letterboxd.com links,
// so ask for Chrome by name there. iPhones already keep the settings pages in the browser. The copied link is the way out if not.
const DATA='https://letterboxd.com/settings/data/';if(kind==='android'&&!window.Capacitor&&!/firefox/i.test(navigator.userAgent))for(const i of['exp','copen'])$(i).href=`intent://${DATA.slice(8)}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(DATA)};end`;
$('ctt').textContent=`Can't find it? The export button is only on the Letterboxd website, not in the app. If the app opened, copy the link and paste it into ${kind==='ios'?'Safari':'Chrome'}.`;
$('clink').onclick=async()=>{try{await navigator.clipboard.writeText(DATA);$('clink').textContent=`Copied. Paste it in ${kind==='ios'?'Safari':'Chrome'}`;setTimeout(()=>$('clink').textContent='Copy the link',4000)}catch{$('clink').textContent='letterboxd.com/settings/data'}};
$('gp').onclick=()=>{gh=!gh;$('gp').textContent=gh?'Play':'Pause'};
// Once Letterboxd is open, the guide waits on "choose my file" for when they come back.
$('copen').onclick=()=>setTimeout(()=>{gi=gfrom=4;gt=0;$('cdt').textContent='Finish connecting';$('copen').classList.add('dim');$('cpick').classList.remove('dim')},400);
$('exp').onclick=e=>{if(conf.user){e.preventDefault();pull()}else if(!conf.oauth){e.preventDefault();$('cdt').textContent='How to connect';openGuide()}};
$('disc').onclick=async()=>{try{await api('logout',{})}catch{}conf.user=null;$('forget').click()};
async function pull(){say('Reading your whole diary…');const log=[];let c='',u='';try{do{const r=await api('diary'+(c?'?cursor='+encodeURIComponent(c):''));log.push(...r.log);u=r.user;c=r.next;say(`Reading your diary: ${log.length} films…`)}while(c&&log.length<20000);
    if(!log.length){say('Your diary has no films in it yet.');return}for(const e of log){if(e.g)TAGS[norm(e.n)+'|'+e.y]=[e.g,e.dir];delete e.g;delete e.dir}store.set('tags3',TAGS);useLog({log,diary:true,user:u});say(`Read all ${log.length} diary entries.`)}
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

const boot=()=>{$('name').value=L.sample?'Sample':store.get('name','');years();refresh('cover');if(!L.sample&&L.user)$('user').value=L.user;if(!L.sample)setTimeout(()=>study(true),1500);if(L.sample)say('Playing a made-up diary until you add yours.')};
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
