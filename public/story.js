// Every story card is drawn on a 1080x1920 canvas by draw(c,t), so the player, the images and the video are the same picture.
const W=1080,H=1920,K='#14181c',SL='#2c3440',O='#ff8000',G='#00e054',B='#40bcf4',WH='#ffffff';
const DF='"Dela Gothic One","Arial Black",sans-serif',BF='Figtree,system-ui,sans-serif';
const cl=x=>Math.max(0,Math.min(1,x)),out=(t,d=0,l=.7)=>1-(1-cl((t-d)/l))**4,pop=(t,d=0,l=.6)=>{const x=cl((t-d)/l);return x?1+2.6*(x-1)**3+1.6*(x-1)**2:0};
const circ=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.fill()};
const poly=(c,p,f)=>{c.fillStyle=f;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.fill()};
const rr=(c,x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,Math.max(0,w),Math.max(0,h),r);c.fill()};
const fnt=(c,s,d)=>c.font=d?`${s}px ${DF}`:`800 ${s}px ${BF}`;
function lines(c,str,w){const o=[];let l='';for(const p of String(str).split(/\s+/)){const n=l?l+' '+p:p;if(l&&c.measureText(n).width>w){o.push(l);l=p}else l=n}if(l)o.push(l);return o}
// Largest size at which the words fit in w and at most `max` lines; returns the y under the block.
function text(c,str,x,y,o){const{w=W-160,s=100,min=30,max=1,f=WH,d=1,al='left',lh=1.12,t=9,at=0,mid=0}=o;let z=s,L;
  for(;;z-=2){fnt(c,z,d);L=lines(c,str,w);if(z<=min||(L.length<=max&&L.every(l=>c.measureText(l).width<=w)))break}
  if(L.length>max){L=L.slice(0,max);L[max-1]+='…'}
  // Lines up the ink itself, not the invisible space around letters, so big and small type share one edge.
  if(mid)y+=c.measureText('H').actualBoundingBoxAscent/2-L.length*z*lh/2+(lh/2-.95)*z;c.textAlign=al;c.textBaseline='alphabetic';c.fillStyle=f;
  L.forEach((l,i)=>{const k=out(t,at+i*.1);while(c.measureText(l).width>w&&l.length>2)l=l.slice(0,-2)+'…';const m=c.measureText(l),q=m.actualBoundingBoxLeft,e=m.actualBoundingBoxRight;
    c.save();c.globalAlpha*=cl(k*k);c.fillText(l,x+(al==='left'?q:al==='right'?-e:(q-e)/2),y+z*.95+i*z*lh+(1-k)*z*.45);c.restore()});
  return y+L.length*z*lh+(d&&!mid?z*.08:0)}
const star=(c,x,y,r,f)=>{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poly(c,p,f)};
const scal=(c,x,y,r,a,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<=96;i++){const q=i/96*Math.PI*2,k=r*(1+.055*Math.cos(q*14));c.lineTo(x+Math.cos(q+a)*k,y+Math.sin(q+a)*k)}c.fill()};

// Original abstract art, one motif per genre, drawn in a 1000x1000 box.
const SETS=[[O,K,WH,B],[G,K,WH,O],[B,K,WH,O],[SL,O,G,WH],[K,B,O,G],[WH,K,G,O]];
const lead=(g,h)=>g[h%7<4?0:Math.min(1,g.length-1)];
const pal=ch=>SETS[hash(ch.id)%SETS.length];
function motif(c,g,p,t,h=0){const[bg,a,b,d]=p,k=out(t,0,1.1),v=h%5;c.save();c.beginPath();c.rect(0,0,1000,1000);c.clip();c.fillStyle=bg;c.fillRect(0,0,1000,1000);
  const D={
  a(){for(let i=0;i<14;i++){const q=i/14*6.283+t*.12+v,r=1100*k;poly(c,[[500,520],[500+Math.cos(q)*r,520+Math.sin(q)*r],[500+Math.cos(q+.23)*r,520+Math.sin(q+.23)*r]],i%2?a:d)}circ(c,500,520,190*k,b)},
  v(){circ(c,680-v*70,340,170*k,d);poly(c,[[-50,1000],[330,1000-720*k],[720,1000]],a);poly(c,[[330,1000-720*k],[212,1000-497*k],[300,1000-560*k],[360,1000-480*k],[440,1000-515*k]],b);poly(c,[[380,1000],[760,1000-470*k],[1080,1000]],b)},
  n(){for(let i=0;i<9;i++)circ(c,(i%3)*330+170,(i/3|0)*330+170+Math.sin(t*1.6+i)*22,(90+((i*7+v)%4)*26)*pop(t,i*.05),[a,b,d][(i+v)%3])},
  c(){for(let i=0;i<5;i++){c.fillStyle=[a,d][i%2];c.beginPath();c.arc(500,1000,(980-i*180)*k,Math.PI,0);c.fill()}circ(c,500,1000,170*k,b);circ(c,230+Math.sin(t)*20,170,70*k,b);circ(c,770-Math.sin(t)*20,170,70*k,b)},
  k(){c.save();c.transform(1,-.18,0,1,0,90);for(let i=0;i<9;i++){c.fillStyle=i%2?d:b;c.fillRect(0,i*112,1000*k,58)}c.restore();c.fillStyle=a;c.beginPath();c.roundRect(360+v*20,1000-560*k,250,700,125);c.fill()},
  d(){rr(c,170,120,660,760*k,20,a);for(let i=0;i<4;i++)rr(c,210+(i%2)*300,160+(i/2|0)*350,280*k,330,8,i===v%4?d:b);circ(c,350+Math.sin(t*.5)*30,330,80*k,a)},
  f(){circ(c,500,430,330*k,d);circ(c,620+Math.sin(t*.6)*14,350,290*k,bg);poly(c,[[330,1000],[330,1000-430*k],[410,1000-560*k],[490,1000-430*k],[490,1000]],a);poly(c,[[540,1000],[540,1000-280*k],[600,1000-390*k],[660,1000-280*k],[660,1000]],b);for(let i=0;i<6;i++)star(c,(i*173+v*90)%940+40,90+(i*97)%260,(16+i%3*8)*pop(t,.3+i*.08),b)},
  h(){for(let i=0;i<7;i++){const s=1-i*.13;c.save();c.translate(500,500);c.rotate((i*.09+Math.sin(t*.5)*.05)*(v%2?1:-1));rr(c,-430*s*k,-430*s*k,860*s*k,860*s*k,0,i%2?bg:a);c.restore()}rr(c,455,410,90*k,180*k,45,d)},
  m(){for(let i=0;i<8;i++)circ(c,500+Math.cos(t*.7+i*.5+v)*i*11,500+Math.sin(t*.7+i*.5+v)*i*11,(480-i*58)*k,i%2?bg:i%4?d:a);circ(c,500,470,62*k,b);poly(c,[[480,480],[520,480],[555,640*k],[445,640*k]],b)},
  u(){c.save();c.translate(500,500);circ(c,0,0,440*k,a);for(let i=0;i<5;i++){c.strokeStyle=bg;c.lineWidth=7;c.beginPath();c.arc(0,0,400-i*42,t+i,t+i+4.6);c.stroke()}circ(c,0,0,165*k,d);circ(c,70*Math.cos(t*2),70*Math.sin(t*2),24,b);circ(c,0,0,24,bg);c.restore()},
  r(){const s=150+Math.sin(t*.9)*16+(1-k)*300;circ(c,500-s,480,300,a);circ(c,500+s,480,300,d);c.save();c.beginPath();c.arc(500-s,480,300,0,7);c.clip();circ(c,500+s,480,300,b);c.restore();for(let i=0;i<4;i++)rr(c,120+i*60,840+i*36,(760-i*120)*k,16,8,i%2?a:d)},
  s(){circ(c,500,500,260*k,d);c.save();c.translate(500,500);c.rotate(-.4+v*.12);c.strokeStyle=a;c.lineWidth=44;c.beginPath();c.ellipse(0,0,440*k,110*k,0,-.35,Math.PI+.35);c.stroke();circ(c,Math.cos(t*.8)*440*k,Math.sin(t*.8)*110*k,46,b);c.restore();for(let i=0;i<14;i++)circ(c,(i*211+v*60)%1000,(i*137)%1000,6+i%3*4,b)},
  t(){for(let i=0;i<9;i++){const s=((i/9+t*.05)%1)**1.6*1.5*k;c.strokeStyle=i%2?a:d;c.lineWidth=10+60*s;c.strokeRect(500-520*s,470-520*s,1040*s,1040*s)}circ(c,500,470,34,b)},
  w(){for(let i=0;i<4;i++){const q=-1.57+Math.sin(t*.5+i*1.6)*.55;c.globalAlpha=.9;poly(c,[[130+i*250,1000],[130+i*250+Math.cos(q-.09)*1300*k,1000+Math.sin(q-.09)*1300*k],[130+i*250+Math.cos(q+.09)*1300*k,1000+Math.sin(q+.09)*1300*k]],i%2?b:d);c.globalAlpha=1}rr(c,0,860,1000,140,0,a)},
  y(){c.strokeStyle=a;c.lineWidth=6;for(let i=0;i<5;i++){const x=180+i*160,y=300+(i*131)%240+Math.sin(t*1.3+i)*24+(1-k)*700;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+30,y+300,500,980);c.stroke();c.fillStyle=[a,b,d][i%3];c.beginPath();c.ellipse(x,y,95,118,0,0,7);c.fill()}},
  b(){circ(c,500,560,300*k,d);poly(c,[[0,1000],[0,700],[120,700],[170,560],[340,560],[400,730],[1000,730],[1000,1000]],a);poly(c,[[0,1000],[620,860],[1000,900],[1000,1000]],b);poly(c,[[690,730],[720,540],[880,540],[920,730]],a)},
  i(){c.fillStyle=a;c.fillRect(0,650,1000,350);circ(c,280+v*110,650,210*k,d);c.fillStyle=a;c.fillRect(0,650,1000,350);for(let i=0;i<5;i++)rr(c,280+v*110-(150-i*22)*k,700+i*48,(300-i*44)*k,18,9,d);rr(c,746,430,14,230,0,a);circ(c,753,400,92*k,b)},
  j(){circ(c,500,420,360*k,d);for(let i=0;i<9;i++){const q=(260+((i*83+v*40)%5)*95)*k;rr(c,i*115-10,1000-q,105,q,0,i%2?a:b)}poly(c,[[560,120],[400,440],[500,440],[430,700*k],[640,360],[530,360]],bg)},
  o(){for(let i=0;i<4;i++){c.fillStyle=i%2?bg:[a,,d][i];c.beginPath();c.roundRect(110+i*95,1000-(900-i*110)*k,780-i*190,1000,[390-i*95,390-i*95,0,0]);c.fill()}circ(c,500,560,60*k,b)}};
  (D[g]||D.d)();c.restore()}
// Official film posters, once looked up and loaded. Everything falls back to the abstract art while one is missing.
const POSTERS={},IMGS=new Map(),fkey=f=>norm(f.film||f.n)+'|'+f.y;
const purl=(f,s)=>POSTERS[fkey(f)]?`/api/poster/${s}/${POSTERS[fkey(f)]}`:'';
function pimg(f,...sizes){for(const s of sizes){const i=IMGS.get(purl(f,s));if(i?.complete&&i.naturalWidth)return i}return null}
function pload(f,s){const u=purl(f,s);if(!u)return Promise.resolve();let i=IMGS.get(u);if(!i){i=new Image();i.src=u;IMGS.set(u,i)}return i.decode().catch(()=>{})}
function cover(c,i,x,y,w,h,r=0,fy=.5){const s=Math.max(w/i.naturalWidth,h/i.naturalHeight),a=w/s,b=h/s;c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();c.drawImage(i,(i.naturalWidth-a)/2,(i.naturalHeight-b)*fy,a,b,x,y,w,h);c.restore()}
// The character themself, in a scene from the film. Until it loads, the poster or the abstract art stands in.
const iurl=(p,s)=>p?`/api/poster/${s}/${p}`:'',got=(p,...z)=>{for(const s of z){const i=IMGS.get(iurl(p,s));if(i?.complete&&i.naturalWidth)return i}return null};
function iload(p,s){const u=iurl(p,s);if(!u)return Promise.resolve();let i=IMGS.get(u);if(!i){i=new Image();i.src=u;IMGS.set(u,i)}return i.decode().catch(()=>{})}
const face=id=>typeof FACES==='object'&&FACES[id]||{},actor=ch=>face(ch.id).a||'';
const art=(c,ch,x,y,w,h,t)=>{const big=w>200,F=face(ch.id),i=big?got(F.p,'original','w1280','w300'):got(F.p,'w300','w1280'),im=big?pimg(ch,'original','w780','w342','w185'):pimg(ch,'w185','w342');
  if(i){const n=i.naturalWidth,m=i.naturalHeight,V=w/h>1.5&&F.w||w/h<.8&&F.n||F,s=Math.max(w/n,h/m)*V.z,a=w/s,b=h/s;return c.drawImage(i,Math.max(0,Math.min(n-a,n*V.x-a/2)),(m-b)*V.y,a,b,x,y,w,h)}
  if(im&&w/h<.8)return cover(c,im,x,y,w,h);
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const s=Math.max(w,h)/1000;c.translate(x+(w-1000*s)/2,y+(h-1000*s)/2);c.scale(s,s);motif(c,lead(ch.g,hash(ch.id)),pal(ch),t,hash(ch.id));c.restore()};
// A film in the top four: its official poster, or a colour-and-type one until that loads.
function poster(c,f,x,y,w,t){const h=w*1.5,im=pimg(f,'w780','w342');if(im){cover(c,im,x,y,w,h,14);c.strokeStyle='#ffffff40';c.lineWidth=2;c.beginPath();c.roundRect(x,y,w,h,14);c.stroke();if(f.r){rr(c,x+w-142,y+h-74,128,60,30,K);text(c,'★ '+f.r,x+w-78,y+h-43,{mid:1,s:36,d:0,w:110,al:'center',f:G})}return}
  const p=SETS[hash(f.n)%SETS.length];c.save();c.beginPath();c.roundRect(x,y,w,h,14);c.clip();c.translate(x,y);c.save();c.scale(w/1000,w/1000);motif(c,f.f?lead(f.f.g,hash(f.n)):'i',p,t,hash(f.n));c.restore();
  c.fillStyle=p[0]===K?SL:K;c.fillRect(0,w,w,h-w);text(c,f.n,w*.07,w*1.03,{w:w*.86,s:w*.13,min:w*.075,max:2,f:WH});text(c,(f.y||'')+(f.r?'   ★ '+f.r:''),w*.07,w*1.36,{w:w*.86,s:w*.075,min:14,d:0,f:G});c.restore();c.strokeStyle='#ffffff40';c.lineWidth=2;c.beginPath();c.roundRect(x,y,w,h,14);c.stroke()}
// The wall: every film once, in rows that always reach both edges and the bottom.
const wallOf=S=>[...new Map(S.E.map(f=>[fkey(f),f])).values()].slice(0,400);
function wallGrid(n,top){const g=n>120?5:8,H0=H-top;let best=null;for(let R=1;R<=n&&R<60;R++){const k=Array.from({length:R},(_,i)=>Math.floor((i+1)*n/R)-Math.floor(i*n/R)),w=k.map(q=>(W-g*(q+1))/q),f=(H0-g*R)/w.reduce((a,b)=>a+b*1.5,0),e=Math.abs(Math.log(f));if(!(f>0&&w.every(v=>v>4)))continue;if(!best||e<best.e)best={e,k,w,f}}
  const o=[];let y=top;best?.k.forEach((q,r)=>{const w=best.w[r],h=w*1.5*best.f;for(let i=0;i<q;i++)o.push([g+i*(w+g),y,w,h]);y+=h+g});return o}
let OWNER='',LIVE=false;
const tail=(c,f=K,al=.8)=>{c.globalAlpha=al;text(c,'Property of '+OWNER,W/2,1776,{s:36,d:0,f,al:'center'});c.globalAlpha=1};
const sent=(...a)=>a.filter(Boolean).join(' ');

// Every length is a whole number of bars in the soundtrack (one bar is two seconds), so cards change on the beat.
function story(S,name,ch,ev,claimed){const A=[],add=(id,bg,dur,alt,draw)=>A.push({id,bg,dur,alt,draw});OWNER=name||'you';const who=name||'You',on=S.ach.filter(a=>a.on);
  add('cover',G,4.8,`${who}: ${S.label} in film`,(c,t)=>{
    for(let i=0;i<8;i++)circ(c,W-120,1580,(720-i*92)*out(t,i*.05,1),[K,O,K,B,K,WH,K,G][i]);
    for(let i=0;i<5;i++){const q=t*.5+i*1.2566;circ(c,W-120+Math.cos(q)*490*out(t,.1),1580+Math.sin(q)*490*out(t,.1),52,G)}
    let y=text(c,who,80,230,{s:84,f:K,t,at:.2,w:900});y=text(c,S.recent?'Lately':S.all?'All time':S.year,80,y+10,{s:330,f:K,t,at:.35,w:940});text(c,'in film',80,y+6,{s:150,f:K,t,at:.5})});
  add('count',K,7.2,`${S.n} films logged`,(c,t)=>{const v=Math.round(S.n*out(t,.2,1.8));
    text(c,S.recent?'Your latest':'You logged',80,190,{s:70,f:WH,t});const yy=text(c,v,80,270,{s:300,f:G,w:920}),top=Math.max(690,text(c,sent(S.n===1?'film.':'films.','At about two hours each, that is '+(S.n*2>=48?Math.round(S.n/12)+' full days':S.n*2+' hours')+' in the dark.'),80,yy+14,{s:44,d:0,max:2,w:900,t,at:.9,lh:1.25})+40);
    const L=wallOf(S),n=L.length;wallGrid(n,top).forEach(([x,y,w,h],i)=>{const k=out(t,.1+i*1.5/n,.6);if(k<=0)return;const f=L[i],Y=y+(1-k)*1500,im=pimg(f,'w342','w185');if(im)return cover(c,im,x,Y,w,h,Math.min(9,w*.06));if(POSTERS[fkey(f)]===''){c.save();c.beginPath();c.rect(x,Y,w,h);c.clip();poster(c,{...f,r:0},x,Y,Math.max(w,h/1.5),9);return c.restore()}rr(c,x,Y,w,h,6,SL)})});
  if(S.dated>2&&!S.recent)add('months',O,4.8,`${MON[S.bigMonth]} was the biggest month with ${S.months[S.bigMonth]} films. Favourite day: ${WK[S.bigDay]}.`,(c,t)=>{const m=Math.max(...S.months);
    let y=text(c,MON[S.bigMonth],80,220,{s:190,f:K,t,w:920});y=text(c,`was your biggest month: ${S.months[S.bigMonth]} films.`,80,y+10,{s:58,f:K,t,at:.2,max:2,d:0});text(c,`Your day is ${WK[S.bigDay]}.`,80,y+10,{s:58,f:K,t,at:.35,d:0});
    S.months.forEach((v,i)=>{const h=880*v/m*pop(t,.3+i*.06,.7),x=66+i*80,big=i===S.bigMonth;rr(c,x,1640-h,70,Math.max(h,6),12,big?WH:K);c.textAlign='center';fnt(c,30);c.fillStyle=K;c.fillText(MON[i][0],x+35,1690);if(v&&t>1){c.fillStyle=big?K:WH;if(h>60)c.fillText(v,x+35,1640-h+44)}});tail(c)});
  if(S.rated>2)add('ratings',K,4.8,`${S.avg.toFixed(1)} star average over ${S.rated} ratings`,(c,t)=>{const m=Math.max(...S.hist);
    text(c,'Your average',80,220,{s:80,t});const y=text(c,S.avg.toFixed(1),80,310,{s:380,w:690,f:G,t,at:.15});const s=out(t,.3);c.save();c.translate(905,y-150);c.rotate(t*.35);star(c,0,0,130*pop(t,.3),O);c.restore();
    text(c,S.avg>=3.8?'You are easy to win over, and that is a gift.':S.avg<3?'Tough room. Films have to earn it with you.':'Fair, balanced, and hard to fool.',80,y+10,{s:52,d:0,max:2,t,at:.5});
    S.hist.forEach((v,i)=>{const h=640*v/m*pop(t,.4+i*.06,.7),x=70+i*95;rr(c,x,1620-h,86,Math.max(h,8),8,v===m?O:'#667788');c.textAlign='center';fnt(c,30);c.fillStyle=WH;c.fillText(i%2?(i+1)/2:(i?i/2:'')+'½',x+43,1672);if(v&&t>1)c.fillText(v,x+43,1620-h-14)});tail(c,WH,.6)});
  const de=Object.entries(S.dec).map(([k,v])=>[+k,v]).sort((a,b)=>a[0]-b[0]);
  if(de.length>1)add('decades',B,4.8,`Films from ${de.length} decades, the oldest ${S.oldest.n} from ${S.oldest.y}`,(c,t)=>{
    let y=text(c,`${de.length} decades`,80,220,{s:170,f:K,t,w:920});y=text(c,`Furthest back: ${S.oldest.n}, ${S.oldest.y}`,80,y+10,{s:54,d:0,f:K,t,at:.2,max:2});
    const m=Math.max(...de.map(x=>x[1])),cols=de.length>9?4:de.length>4?3:2,rows=Math.ceil(de.length/cols),cw=960/cols,rh=Math.min(1120/rows,cw+70),y0=640+(1080-rh*rows)/2;
    de.forEach(([k,v],i)=>{const last=i>=cols*(rows-1)?(cols*rows-de.length)*cw/2:0,x=60+last+cw*(i%cols+.5),yy=y0+rh*((i/cols|0)+.5),r=Math.max(44,Math.min(cw,rh-60)/2*Math.sqrt(v/m)*.98);circ(c,x,yy-20,r*pop(t,.3+i*.08),v===m?O:K);
      if(t>.5+i*.08){c.textAlign='center';fnt(c,Math.max(30,r*.6),1);c.fillStyle=v===m?K:WH;c.fillText(v,x,yy-20+Math.max(30,r*.6)*.36);fnt(c,34);c.fillStyle=K;c.fillText(k+'s',x,yy+Math.min(cw,rh-60)/2+18)}});tail(c)});
  if(S.known.length>3)add('genres',WH,4.8,'Top genres: '+S.genres.slice(0,5).map(g=>GENRES[g[0]]+' '+g[1]).join(', '),(c,t)=>{const g=S.genres.slice(0,5),m=g[0][1];text(c,'You kept coming back to',80,210,{s:64,f:K,t});
    const hs=g.map(x=>.5+x[1]/m),sum=hs.reduce((a,b)=>a+b,0);let y=330;g.forEach(([k,v],i)=>{const h=1330*hs[i]/sum,kx=out(t,.2+i*.14,.8);c.fillStyle=[O,G,B,K,SL][i];c.fillRect(-W*(1-kx),y,W,h-8);
      const f=i>2?WH:K,z=Math.min(h*.6,170);c.save();c.translate(-W*(1-kx),0);const vz=Math.min(h*.5,90),my=y+(h-8)/2;fnt(c,vz,1);const vw=c.measureText(v).width;text(c,GENRES[k],80,my,{s:z,f,w:W-160-vw-50,mid:1});text(c,String(v),W-80,my,{s:vz,f,al:'right',mid:1,w:400});c.restore();y+=h});
    text(c,`From the ${S.known.length} of ${S.U.length} films it could place`,W/2,1700,{s:32,d:0,f:K,al:'center'});tail(c)});
  const NUM=['','one','two','three','four'],T4=S.top.length;
  if(T4>1){
  // Drum roll: sticks speed up, stars jump on the skin, rings push outward.
  add('roll',SL,4.8,`Drum roll. Your top ${NUM[T4]}.`,(c,t)=>{const v=Math.min(1,t/4.2),q=t*(9+v*16),sh=Math.sin(t*70)*v*7;for(let i=0;i<6;i++){const p=(t*(.5+v)+i/6)%1;c.globalAlpha=(1-p)*.55;c.strokeStyle=[O,G,B][i%3];c.lineWidth=26;c.beginPath();c.ellipse(540,1230,260+p*900,(260+p*900)*.62,0,0,7);c.stroke()}c.globalAlpha=1;
    let y=text(c,S.recent?`${S.n} films lately.`:`${S.n} films.`,80,200,{s:110,t,w:920});y=text(c,T4===4?'Only four made it.':`Only ${NUM[T4]} made it.`,80,y+4,{s:110,f:G,t,at:.5,w:920});if(t>1.6)text(c,'Drum roll, please',80,y+26,{s:56,d:0,t,at:1.6});
    c.save();c.translate(sh,-Math.abs(sh)*.6);c.fillStyle=O;c.beginPath();c.moveTo(200,1230);c.lineTo(240,1600);c.ellipse(540,1600,300,96,0,Math.PI,0,true);c.lineTo(880,1230);c.fill();c.strokeStyle=K;c.lineWidth=14;c.beginPath();for(let i=0;i<=8;i++){const a=Math.PI*i/8,X=540-Math.cos(a)*(i%2?305:330),Y=i%2?1590+Math.sin(a)*90:1262+Math.sin(a)*100;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke();
    c.fillStyle=K;c.beginPath();c.ellipse(540,1230,356,122,0,0,7);c.fill();c.fillStyle=WH;c.beginPath();c.ellipse(540,1222,328,104+Math.sin(q*2)*5*v,0,0,7);c.fill();c.restore();
    for(let i=0;i<9;i++){const p=(t*(1.1+i%3*.25)+i*.37)%1,h=(150+i%4*90)*(.35+v);star(c,300+i*60,1200-4*h*p*(1-p),16+i%3*7,[O,G,B][i%3])}
    for(const d of[-1,1]){const a=Math.max(0,Math.sin(q+(d>0?Math.PI:0))),X=540+d*120,Y=1196-a*(150+v*60),hx=540+d*520,hy=820-a*40;c.strokeStyle=WH;c.lineWidth=28;c.lineCap='round';c.beginPath();c.moveTo(hx,hy);c.lineTo(X,Y);c.stroke();c.lineCap='butt';circ(c,X,Y,27,G);if(a<.12){c.globalAlpha=.7;c.strokeStyle=O;c.lineWidth=8;c.beginPath();c.ellipse(X,1216,62,20,0,0,7);c.stroke();c.globalAlpha=1}}
    tail(c,WH,.6)});
  // The countdown. Each poster drops in on a beat, with the reason it is there.
  S.top.map((f,i)=>[f,i]).reverse().forEach(([f,i])=>{const one=i===0,bg=[G,B,O,SL][i],ink=bg===SL?WH:K,w=S.why[i];add('no'+(i+1),bg,one?7.2:4.8,`Number ${i+1}: ${f.n}. ${w.head}. ${w.more.join('. ')}`,(c,t)=>{const hit=one?1.8:.6,k=cl((t-hit+.32)/.32),e=k*k,sk=t>hit?Math.exp(-(t-hit)*7)*Math.sin((t-hit)*60)*(one?26:15):0;
    c.save();c.translate(sk,sk*.5);
    if(one){c.save();c.translate(540,780);c.rotate(t*.12);for(let a=0;a<16;a++){const r=1500*out(t,.1,1.2);poly(c,[[0,0],[Math.cos(a*.3927)*r,Math.sin(a*.3927)*r],[Math.cos(a*.3927+.2)*r,Math.sin(a*.3927+.2)*r]],a%2?'#00c94b':'#1cf06b')}c.restore()}
    c.globalAlpha=one?.95:.9;text(c,one?'#1':i+1,one?540:80,one?120:170,{s:one?200:370,al:one?'center':'left',w:900,f:bg===SL?'#5a6b7a':K,t,at:0});c.globalAlpha=1;
    if(one&&t<hit){const s=1+.1*Math.sin(t*22);c.save();c.translate(540,960);c.scale(s,s);star(c,0,0,230,K);star(c,0,0,170,WH);c.restore()}
    if(k>0){const z=2.6-1.6*e,X=one?540:690,Y=one?810:770;c.save();c.globalAlpha=cl(k*3);c.translate(X,Y);c.rotate((1-e)*(i%2?.5:-.5)+(i%2?.035:-.035));c.scale(z,z);const pw=one?600:540;c.fillStyle='#0005';c.beginPath();c.roundRect(-pw/2+18,-pw*.75+22,pw,pw*1.5,16);c.fill();poster(c,f,-pw/2,-pw*.75,pw,t);c.restore()}
    if(one&&t>hit)for(let a=0;a<30;a++){const q=a*2.4,d=out(t,hit,1.6)*(420+a%5*130);c.save();c.translate(540+Math.cos(q)*d,800+Math.sin(q)*d*1.2+(t-hit)**2*30);c.rotate(t*2+a);star(c,0,0,15+a%4*8,[K,WH,O,B][a%4]);c.restore()}
    c.restore();if(t>hit){let y=text(c,f.n,80,one?1285:1210,{s:104,min:54,max:2,f:ink,t,at:hit+.15,w:920});y=text(c,w.head+'.',80,y+14,{s:54,d:0,max:2,f:ink,t,at:hit+.5,lh:1.2});w.more.forEach((m,n)=>{if(y<1650)y=text(c,m+'.',80,y+10,{s:42,d:0,max:2,f:ink,t,at:hit+.9+n*.4,lh:1.2})})}
    tail(c,ink,.7)})});
  add('top',K,4.8,'Top films: '+S.top.map(f=>f.n).join(', '),(c,t)=>{text(c,`Your top ${NUM[T4]}`,80,190,{s:130,t,w:920});
    S.top.forEach((f,i)=>{const k=pop(t,.1+i*.12,.6),x=80+(i%2)*480,y=370+(i/2|0)*690;c.save();c.translate(x+220,y+330);c.rotate((1-k)*(i%2?.5:-.5));c.scale(Math.max(k,.001),Math.max(k,.001));poster(c,f,-220,-330,440,t);circ(c,-190,-300,50,[G,B,O,WH][i]);text(c,i+1,-190,-299,{mid:1,s:52,w:80,al:'center',f:K});c.restore()});tail(c,WH,.6)})}
  if(on.length)add('badges',SL,7.2,'Achievements: '+on.map(a=>a.name).join(', '),(c,t)=>{S.hit=[];const L=[...on].sort((a,b)=>b.v/b.goal-a.v/a.goal);const F=L.find(a=>a.id==='count'),l=(F?[F]:[]).concat(L.filter(a=>a!==F)).slice(0,6);
    text(c,`${on.length} achievement${on.length>1?'s':''}`,80,190,{s:120,t,w:920});text(c,'unlocked',80,320,{s:120,f:G,t,at:.12});
    const rows=Math.ceil(l.length/2),rh=Math.min(430,1260/rows),y0=480+(1260-rh*rows)/2;l.forEach((a,i)=>{const at=.4+i*.28,k=cl((t-at)/.45);if(!k)return;const z=k<1?2.2-1.2*(1-(1-k)**3):1,x=i===l.length-1&&!(i%2)?540:290+(i%2)*500,y=y0+rh*(i/2|0)+140;S.hit[i]={id:a.id,x,y:y+50,r:230};
      c.save();c.globalAlpha=cl(k*2);c.translate(x,y);c.scale(z,z);const f=[O,G,B][i%3];scal(c,0,0,130,t*.25*(i%2?1:-1),f);circ(c,0,0,104,K);text(c,a.show,0,-2,{mid:1,s:92,w:166,al:'center',f});c.restore();
      if(k>=1){text(c,a.name,x,y+146,{s:42,w:470,al:'center',f:WH,min:26});text(c,a.detail,x,y+202,{s:31,d:0,w:470,al:'center',f:'#c5d2de',min:24})}});if(LIVE&&t>2)text(c,'Tap a badge to see how you earned it',W/2,1836,{s:32,d:0,f:G,al:'center',t,at:2});tail(c,WH,.6)});
  const p=pal(ch),ink=p[0]===K||p[0]===SL?WH:K;
  add('tease',K,4.8,'The part goes to',(c,t)=>{const q=Math.sin(t*2.2)*.35;for(const[x,f,s]of[[100,O,1],[980,B,-1],[540,G,.5]]){c.globalAlpha=.85;poly(c,[[x,-60],[x+(540-x)*.9+q*600*s-330,1300],[x+(540-x)*.9+q*600*s+330,1300]],f)}c.globalAlpha=1;c.fillStyle=SL;c.beginPath();c.ellipse(540,1500,900,280,0,0,7);c.fill();rr(c,0,1500,W,420,0,SL);
    const s=1+.04*Math.sin(t*7);c.save();c.translate(540,780);c.scale(s,s);rr(c,-470,-190,940,350,24,K);text(c,'The part',0,-160,{s:140,al:'center'});text(c,'goes to',0,-10,{s:140,al:'center',f:G});c.restore()});
  add('role',p[0],7.2,`${who} cast as ${ch.n} from ${ch.film}. ${ch.why}`,(c,t)=>{const hh=900*out(t,0,.8);c.save();c.beginPath();c.rect(0,900-hh,W,hh);c.clip();art(c,ch,0,0,W,900,t);c.restore();
    let y=text(c,`${who==='You'?'You are':who+' is'}`,80,950,{s:56,d:0,f:ink,t,at:.4});y=text(c,ch.n,80,y+4,{s:190,min:70,max:2,f:ink,t,at:.5,w:920});y=text(c,`${ch.film}, ${ch.y}${actor(ch)?'. Played by '+actor(ch):''}`,80,y+14,{s:46,d:0,f:ink,t,at:.75,max:2});y=text(c,ch.why,80,y+26,{s:50,d:0,f:ink,t,at:.95,max:4,lh:1.25});
    const e=ev[ev.length-1];if(e&&y<1560){c.fillStyle=ink;c.globalAlpha=out(t,1.3);c.fillRect(80,y+34,140,8);c.globalAlpha=1;text(c,e,80,y+66,{s:42,d:0,f:ink,t,at:1.35,max:2,lh:1.25})}
    tail(c,ink)});
  // The friend you are, the buddy you would have on screen, and a real friend if one was added.
  const chum=palFor(S,name||'x',S.palN||0),bud=buddyFor(S,ch,name||'x');S.bud=bud;
  const[sc,sv,pbg]=sceneFor(chum.title),pk=pbg===K||pbg===SL?WH:K;add('pal',pbg,7.2,`In the group chat you are ${chum.title}. ${chum.why}`,(c,t)=>{let y=text(c,'In the group chat, you are',80,190,{s:52,d:0,f:pk,t});y=text(c,chum.title.toLowerCase(),80,y+4,{s:118,min:70,max:3,f:pk,t,at:.2,w:920});
    if(sc!=='chat'){const top=Math.max(y+30,570),bot=1330,z=Math.min(1,(bot-top)/600);c.save();c.translate(540,(top+bot)/2);c.scale(z,z);c.lineWidth=1;SCENES[sc](c,t,pk,sv,S);c.restore();
      const q=pop(t,2.1,.45);if(q>0){fnt(c,50);const L=lines(c,chum.reply,760),w=Math.max(...L.map(l=>c.measureText(l).width))+88,h=L.length*64+52;c.save();c.translate(1000,1366+h);c.scale(q,q);c.translate(-1000,-1366-h);rr(c,1000-w,1366,w,h,46,pbg===G?K:G);poly(c,[[960,1366+h-46],[1024,1366+h+6],[930,1366+h]],pbg===G?K:G);c.textAlign='left';c.fillStyle=pbg===G?WH:K;fnt(c,50);L.forEach((l,i)=>c.fillText(l,1044-w,1438+i*64));c.restore()}
      text(c,chum.why,80,1586,{s:46,d:0,max:2,f:pk,t,at:3,lh:1.2})}else{
    const by=Math.max(y+70,760),bub=(str,Y,me,at,col)=>{const k=pop(t,at,.45);if(k<=0)return 0;fnt(c,50);const L=lines(c,str,600),w=Math.max(...L.map(l=>c.measureText(l).width))+88,h=L.length*64+56,X=me?1000-w:80;c.save();c.translate(me?1000:80,Y+h);c.scale(k,k);c.translate(me?-1000:-80,-Y-h);rr(c,X,Y,w,h,46,col);poly(c,me?[[960,Y+h-46],[1024,Y+h+6],[930,Y+h]]:[[120,Y+h-46],[56,Y+h+6],[150,Y+h]],col);c.textAlign='left';c.fillStyle=me?K:WH;fnt(c,50);L.forEach((l,i)=>c.fillText(l,X+44,Y+74+i*64));c.restore();return h};
    let Y=by;Y+=(bub(chum.ask,Y,0,.9,K)||120)+44;if(t>1.7&&t<2.7){rr(c,800,Y,200,110,46,G);for(let i=0;i<3;i++)circ(c,850+i*50,Y+55-Math.max(0,Math.sin(t*9-i*.8))*16,14,K)}if(t>=2.7){Y+=(bub(chum.reply,Y,1,2.7,G)||120)+44;bub(chum.then,Y,0,3.5,K)}
    text(c,chum.why,80,Math.min(1590,Math.max(Y+190,1400)),{s:50,d:0,max:2,f:K,t,at:3.9,lh:1.2})}if(LIVE&&chum.of>1)text(c,`Tap to see another side of you (${chum.at+1} of ${chum.of})`,W/2,1836,{s:32,d:0,f:pk,al:'center',t,at:1});tail(c,pk)});
  if(sc!=='chat')A[A.length-1].beats=[[2.1,81],[3,76]];
  if(bud)add('buddy',O,7.2,`Your film buddy is ${bud.c.n} from ${bud.c.film}. ${bud.sh.join('. ')}`,(c,t)=>{text(c,'Your film buddy is',80,190,{s:60,d:0,f:K,t});const m=cl((t-.3)/.5),e=1-(1-m)**3,b=t>.8?Math.exp(-(t-.8)*5)*Math.sin((t-.8)*26)*.12:0;
    for(const[q,d]of[[ch,-1],[bud.c,1]]){c.save();c.translate(540+d*(700-485*e),650);c.rotate(d*(.09+b));c.fillStyle='#0004';c.beginPath();c.roundRect(-188,-284,400,600,18);c.fill();c.beginPath();c.roundRect(-200,-300,400,600,18);c.clip();art(c,q,-200,-300,400,600,t);c.restore()}
    if(t>.8){for(let i=0;i<12;i++){const a=i*.5236,r=out(t,.8,.5)*330;c.globalAlpha=1-cl((t-1)/.7);star(c,540+Math.cos(a)*r,650+Math.sin(a)*r,18,WH)}c.globalAlpha=1;const k=pop(t,.8,.4);circ(c,540,650,86*k,K);if(k>.5)star(c,540,653,52*k,G)}
    let y=text(c,bud.c.n,80,1010,{s:130,min:66,max:2,f:K,t,at:1.1,w:920});y=text(c,`${bud.c.film}, ${bud.c.y}${actor(bud.c)?'. Played by '+actor(bud.c):''}`,80,y+6,{s:42,d:0,max:2,f:K,t,at:1.3});bud.sh.forEach((h,i)=>{y=text(c,h+'.',80,y+(i?10:26),{s:48,d:0,max:2,f:K,t,at:1.7+i*.6,lh:1.2})});tail(c)});
  const fr=S.friend;if(fr)add('match',K,7.2,`${who} and ${fr.name} match ${fr.pct} percent`,(c,t)=>{const v=out(t,.4,1.6),R=250;for(const[d,f]of[[-1,G],[1,B]])circ(c,540+d*(330-190*v*fr.pct/100-20),760,R*out(t,0,.6),f);c.save();c.beginPath();c.arc(540-(330-190*v*fr.pct/100-20),760,R,0,7);c.clip();circ(c,540+(330-190*v*fr.pct/100-20),760,R,WH);c.restore();
    let y=text(c,`${who} + ${fr.name}`,80,200,{s:90,max:2,min:44,t,w:920});text(c,Math.round(fr.pct*v)+'%',540,1080,{s:270,al:'center',f:G,w:900});y=1410;for(const l of[fr.g?`${fr.g} is where you two meet.`:'',fr.both.length?`You have both seen ${fr.both.slice(0,2).map(b=>b.n).join(' and ')}.`:'No films in common yet. Plan one.'].filter(Boolean))y=text(c,l,80,y+10,{s:46,d:0,max:2,t,at:1.6,lh:1.2});text(c,`From ${fr.name}'s latest ${fr.n} films`,80,1668,{s:32,d:0,t,at:2});tail(c,WH,.6)});
  // The recap builds in three beats: the role, the numbers, then the names.
  add('recap',K,9.6,`Recap: ${S.n} films, ${on.length} achievements, cast as ${ch.n}`,(c,t)=>{art(c,ch,60,150,960,500,t);let y=text(c,`${who}, ${S.when}`,60,680,{s:54,w:960,t,at:.2});y=text(c,`cast as ${ch.n}`,60,y+2,{s:80,f:G,w:960,max:2,t,at:.5});
    const st=[[S.n,S.n===1?'film':'films',O],[S.rated?S.avg.toFixed(1):S.habits.size,S.rated?'average stars':'habits',G],[S.genres[0]?GENRES[S.genres[0][0]]:'—','top genre',B],[on.length,'achievements',WH]],y0=Math.max(940,y+22),hh=172;
    st.forEach(([a,b,f],i)=>{const k=pop(t,1.4+i*.35);if(k<=0)return;c.save();c.translate(60+(i%2)*490+235,y0+(i/2|0)*(hh+16)+hh/2);c.scale(k,k);rr(c,-235,-hh/2,470,hh,20,f);text(c,typeof a==='number'?Math.round(a*out(t,1.4+i*.35,1)):a,0,-22,{mid:1,s:84,w:410,al:'center',f:K,min:24});text(c,b,0,48,{mid:1,s:36,d:0,w:410,al:'center',f:K});c.restore()});
    const rows=[[S.top[0]&&'Film of the year',S.top[0]?.n],[S.dir[1]>1&&'Most watched director',S.dir[0]],[bud&&'Film buddy',bud?.c.n],['In the group chat',chum.title]].filter(r=>r[0]&&r[1]).slice(0,4);if(S.top[0]&&S.recent)rows[0][0]='Top film lately';let ry=y0+2*(hh+16)+14;const rh=Math.min(96,(1735-ry)/rows.length);
    rows.forEach(([a,b],i)=>{const at=3.4+i*.7,k=out(t,at,.6);if(k<=0)return;c.save();c.translate((1-k)*300,0);c.globalAlpha=k;c.fillStyle='#46535f';c.fillRect(60,ry+i*rh,960,3);text(c,a,60,ry+i*rh+rh/2+2,{mid:1,s:34,d:0,f:'#c5d2de',w:380});text(c,b,1020,ry+i*rh+rh/2+2,{mid:1,s:42,d:0,al:'right',w:570,min:26,f:WH});c.restore()});tail(c,WH,.6)});
  return A}
function frame(c,A,i,t){const s=A[i];c.save();c.fillStyle=s.bg;c.fillRect(0,0,W,H);if(i&&t<.5){c.fillStyle=A[i-1].bg;c.fillRect(0,0,W,H);c.beginPath();c.arc(W/2,H/2,1150*(1-(1-t/.5)**2),0,7);c.clip();c.fillStyle=s.bg;c.fillRect(0,0,W,H)}s.draw(c,t);c.restore()}
