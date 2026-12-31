import{json}from'../_lib.js';
const dec=s=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&#x([0-9a-f]+);/gi,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/&#(\d+);/g,(_,d)=>String.fromCodePoint(+d)).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&').trim();
export function parseFeed(x){const out=[];for(const m of x.matchAll(/<item>([\s\S]*?)<\/item>/g)){const g=t=>{const r=m[1].match(new RegExp(`<${t}(?: [^>]*)?>([\\s\\S]*?)</${t}>`));return r?dec(r[1]):''};const n=g('letterboxd:filmTitle');if(!n)continue;
  out.push({n,y:+g('letterboxd:filmYear')||0,r:+g('letterboxd:memberRating')||0,d:/^\d{4}-\d\d-\d\d$/.test(g('letterboxd:watchedDate'))?g('letterboxd:watchedDate'):null,w:/yes/i.test(g('letterboxd:rewatch'))?1:0,l:/yes/i.test(g('letterboxd:memberLike'))?1:0,t:+g('tmdb:movieId')||0})}return out}
export const onRequestGet=async({request,env})=>{const q=new URL(request.url).searchParams,u=q.get('u')||'';
  if(!/^[A-Za-z0-9_]{1,30}$/.test(u))return json({error:'username'},400);
  const r=await fetch(`${env.FEED_BASE||'https://letterboxd.com'}/${u.toLowerCase()}/rss/`,{headers:{accept:'application/rss+xml','user-agent':'Castlist/1.0 (+'+new URL(request.url).origin+')'},cf:{cacheTtl:600,cacheEverything:true}}).catch(()=>null);
  if(!r)return json({error:'letterboxd'},502);if(r.status===404)return json({error:'not-found'},404);if(!r.ok)return json({error:'blocked'},502);
  const x=await r.text();if(!x.includes('<rss'))return json({error:'blocked'},502);return json({user:u,log:parseFeed(x)})};
