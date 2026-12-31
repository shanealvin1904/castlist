// Your own song, fitted to the story. The file stays on this device: it is opened, arranged and mixed here, never uploaded.
// The arranger finds the biggest lift in the song and lands it on the number one film. A song that is too short is made
// longer by going back to a moment that sounds the same, so the join falls on the beat. A long one is simply cut around the lift.
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
  for(let l=2;l<=n;l<<=1){const a=-2*Math.PI/l,h=l>>1;for(let k=0;k<h;k++){const wr=Math.cos(a*k),wi=Math.sin(a*k);for(let i=k;i<n;i+=l){const j=i+h,x=re[j]*wr-im[j]*wi,y=re[j]*wi+im[j]*wr;re[j]=re[i]-x;im[j]=im[i]-y;re[i]+=x;im[i]+=y}}}}
// Where the story peaks, in seconds, and how long it runs.
function storyPeak(A){const at={};let T=0;for(const s of A){at[s.id]??=T;T+=s.dur}return{T,peak:at.no1!==undefined?at.no1+1.5:at.role!==undefined?at.role:T*.45}}
// Returns pieces of the song as [from,to] in seconds, in playing order.
function songPlan(ch,sr,T,peak){
  const q=Math.max(1,Math.floor(sr/11025)),r=sr/q,N=Math.floor(ch[0].length/q),m=new Float32Array(N);for(let i=0;i<N;i++){let v=0;for(let j=0;j<q;j++)v+=ch[0][i*q+j]+ch[1][i*q+j];m[i]=v/q/2}
  const H=512,F=1024,B=24,n=Math.max(0,Math.floor((N-F)/H)),ft=new Float32Array(n*B),en=new Float32Array(n),fx=new Float32Array(n),win=Float32Array.from({length:F},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/F)),ed=Array.from({length:B+1},(_,i)=>Math.round(2*Math.pow(F/2/2,i/B)+i*.6));
  for(let k=0;k<n;k++){const re=new Float32Array(F),im=new Float32Array(F);let e=0;for(let i=0;i<F;i++){const v=m[k*H+i];e+=v*v;re[i]=v*win[i]}en[k]=e/F;fft(re,im);for(let b=0;b<B;b++){let s=0;const a=Math.min(ed[b],F/2-1),z=Math.min(F/2,Math.max(a+1,ed[b+1]));for(let i=a;i<z;i++)s+=re[i]*re[i]+im[i]*im[i];ft[k*B+b]=Math.log(1e-4+s/(z-a));if(k)fx[k]+=Math.max(0,ft[k*B+b]-ft[(k-1)*B+b])}}
  const f=t=>Math.round(t*r/H),s=k=>k*H/r,top=en.reduce((a,b)=>Math.max(a,b),0)||1;let a=0,z=n-1;while(a<n-1&&en[a]<top*1e-4)a++;while(z>a&&en[z]<top*1e-4)z--;
  const t0=s(a),t1=Math.min(ch[0].length/sr,s(z)+F/r),len=t1-t0;if(len<12)return len<1?null:Array.from({length:Math.ceil(T/len)},()=>[t0,t1]);
  // The lift: the step up from the seconds before to the seconds after, across low and high sounds alike.
  const cs=new Float64Array(n+1);for(let k=0;k<n;k++){let v=0;for(let b=0;b<B;b++)v+=ft[k*B+b];cs[k+1]=cs[k]+v/B*4.343}const avg=(i,j)=>(cs[Math.min(n,j)]-cs[Math.max(0,i)])/Math.max(1,Math.min(n,j)-Math.max(0,i)),w=f(5);let D=a,best=-1e9;
  for(let k=f(t0+Math.min(8,len*.25));k<f(t1-Math.min(8,len*.2));k++){const u=avg(k,k+w),v=u-avg(k-w,k)+u*.5;if(v>best){best=v;D=k}}
  let hi=-1;const D0=D;for(let k=Math.max(1,D0-f(.6));k<=D0+f(.6);k++)if(fx[k]>hi){hi=fx[k];D=k}
  // Pin the lift to the exact start of that sound, not the middle of a 50 millisecond frame.
  {let bi=D*H,bv=-1;const c=64;for(let i=Math.max(c*4,(D-1)*H);i<Math.min(N-c*4,(D+2)*H);i+=16){let x=1e-6,y=0;for(let j=1;j<=c*4;j++)x+=m[i-j]*m[i-j];for(let j=0;j<c*4;j++)y+=m[i+j]*m[i+j];const v=y*y/(x+top*.02);if(v>bv){bv=v;bi=i}}var drop=bi/r}
  // Even out the sound's overall colour, then compare moments by shape.
  const mu=new Float32Array(B);for(let k=a;k<=z;k++)for(let b=0;b<B;b++)mu[b]+=ft[k*B+b]/(z-a+1);for(let k=0;k<n;k++){let l=0;for(let b=0;b<B;b++){const v=ft[k*B+b]-=mu[b];l+=v*v}l=Math.sqrt(l)||1;for(let b=0;b<B;b++)ft[k*B+b]/=l}
  // The song's own beat, from how regularly new sounds begin. Joins should be whole bars of four.
  let beat=0,bsc=0;{let av=0;for(let k=a;k<=z;k++)av+=fx[k]/(z-a+1);const M=Math.min(z-a-8,f(20)),ac=new Float64Array(Math.max(0,M+2));for(let L=0;L<M+2;L++){let v=0,c=0;for(let k=a+2;k+L<=z;k++){v+=(fx[k]-av)*(fx[k+L]-av);c++}ac[L]=v/Math.max(1,c)}for(let q=.36;q<.95;q+=.0005){let v=0,c=0;for(let k=1;k<=24&&q*k*r/H<M;k++){const x=q*k*r/H,i=Math.floor(x);v+=ac[i]*(1-x+i)+ac[i+1]*(x-i);c++}v=v/c/(ac[0]||1)*Math.exp(-.5*(Math.log2(q/.55)/.7)**2);if(v>bsc){bsc=v;beat=q}}}
  const off=L=>{if(!beat)return 0;const g=beat*4,e=Math.abs(L-Math.round(L/g)*g);return Math.max(0,e-.012)};
  const loop=(lo,hi,need)=>{const A0=f(lo),Z=f(hi),W=f(1.2);const room=Z-A0,tops=[];for(let L=f(Math.min(4,(hi-lo)*.4));L<room-2;L++){const c=new Float64Array(room-L+1);for(let i=0;i<room-L;i++){let v=0;const p=(A0+i)*B,o=p+L*B;for(let b=0;b<B;b++)v+=ft[p+b]*ft[o+b];c[i+1]=c[i]+v}
      const reps=Math.ceil(need/s(L)),over=reps*s(L)-need,bonus=.09*Math.min(1,s(L)/16)-.012*reps-.05*Math.min(1,over/10)-3*Math.min(.12,off(s(L)));let bs=-1e9,bi=-1;
      for(let i=0;i<room-L;i++){const x=Math.max(0,i-W),y=Math.min(room-L,i+W);if(y-x<W)continue;const v=(c[y]-c[x])/(y-x)+bonus;if(v>bs){bs=v;bi=i}}if(bi>=0)tops.push([bs,A0+bi,L])}
    // Of the likeliest joins, keep the one whose two moments line up best sample for sample.
    let best=null;const R=Math.round(r*.05),Q=Math.round(r*.35);for(const[fit,pk,lk]of tops.sort((a,b)=>b[0]-a[0]).slice(0,40)){const p=pk*H,L=lk*H;let bv=-2,bd=0;for(let d=-R;d<=R;d++){let x=0,y=0,u=0;for(let i=-Q;i<Q;i+=3){const g=m[p+i]||0,h=m[p+L+d+i]||0;x+=g*h;y+=g*g;u+=h*h}const v=x/Math.sqrt(y*u+1e-9)-6*off((L+d)/r);if(v>bv){bv=v;bd=d}}const v=fit+.3*bv;if(!best||v>best.v){const l=(L+bd)/r;best={v,p:p/r,L:l,n:Math.ceil(need/l),fit,match:bv}}}
    return best};
  const pre=[],post=[],nA=peak-(drop-t0),nB=T-peak-(t1-drop);let A1=null,B1=null;
  if(nA<=0)pre.push([drop-peak,drop]);else{A1=loop(t0,drop,nA);if(A1){const x=A1.n*A1.L-nA;let h=t0+x;pre.push([t0,A1.p+A1.L]);for(let i=1;i<A1.n;i++)pre.push([A1.p,A1.p+A1.L]);pre.push([A1.p,drop]);let cut=x;while(cut>0){const g=pre[0][1]-pre[0][0];if(g<=cut){pre.shift();cut-=g}else{pre[0][0]+=cut;cut=0}}}else pre.push([t0,drop])}
  if(nB<=0)post.push([drop,drop+T-peak]);else{B1=loop(drop,t1,nB);if(B1){post.push([drop,B1.p+B1.L]);for(let i=1;i<B1.n;i++)post.push([B1.p,B1.p+B1.L]);post.push([B1.p,t1])}else post.push([drop,t1])}
  return Object.assign([...pre,...post],{drop,beat,A1,B1,join:pre.length,lead:Math.max(0,peak-pre.reduce((x,g)=>x+g[1]-g[0],0))})}
function fitSong(b,A,sr){const{T,peak}=storyPeak(A),ch=[b.getChannelData(0),b.getChannelData(b.numberOfChannels>1?1:0)],P=songPlan(ch,b.sampleRate,T,peak),n=Math.round((T+.02)*sr),out=new AudioBuffer({length:n,numberOfChannels:2,sampleRate:sr});if(!P)return out;
  const X=Math.round(.03*sr),O=[out.getChannelData(0),out.getChannelData(1)],k=b.sampleRate/sr;let at=Math.round((P.lead||0)*sr);
  P.forEach(([x,y],i)=>{const N=Math.round((y-x)*sr),s0=x*b.sampleRate,fi=i>0&&Math.abs(P[i-1][1]-x)>1e-6,fo=i<P.length-1&&Math.abs(P[i+1][0]-y)>1e-6;for(let c=0;c<2;c++)for(let j=fi?-X:0;j<N+(fo?X:0);j++){const o=at+j;if(o<0||o>=n)continue;const p=s0+j*k,f=Math.floor(p),v=(ch[c][f]||0)+((ch[c][f+1]||0)-(ch[c][f]||0))*(p-f);let g=1;if(fi&&j<X)g=(j+X)/2/X;if(fo&&j>N-X)g=Math.min(g,(N+X-j)/2/X);O[c][o]+=v*g}at+=N});
  // Same loudness ceiling as the built-in track, with a soft start and a proper fade at the end.
  let pk=0;for(const c of O)for(const v of c)pk=Math.max(pk,Math.abs(v));const g=pk>0?Math.min(1.6,.89/pk):1,fi=.25*sr,fo=2.6*sr;for(const c of O)for(let i=0;i<n;i++){const e=(n-1-i)/fo;c[i]*=g*Math.min(1,i/fi)*(e<1?e*e*(3-2*e):1)}return out}
// The chosen song is remembered in this browser only.
const songBox=(mode,fn)=>new Promise((ok,no)=>{const q=indexedDB.open('castlist',1);q.onupgradeneeded=()=>q.result.createObjectStore('song');q.onerror=()=>no(q.error);q.onsuccess=()=>{const t=q.result.transaction('song',mode),x=fn(t.objectStore('song'));t.oncomplete=()=>{ok(x.result);q.result.close()};t.onabort=t.onerror=()=>{no(t.error);q.result.close()}}});
const songKeep=f=>songBox('readwrite',s=>f?s.put({name:f.name,file:f},'mine'):s.delete('mine')).catch(()=>{}),songSaved=()=>songBox('readonly',s=>s.get('mine')).catch(()=>null);
