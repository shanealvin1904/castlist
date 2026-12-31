// Film data: straight from TMDB if this site has a token, otherwise through JEBAVERSE, whose server holds the key.
import{norm}from'./_lib.js';
const words=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean),yr=r=>+(r.release_date||'').slice(0,4)||0;
// The right film among search results, or 0. A wrong poster is worse than none, so a merely similar title never counts:
// "Happy" is not "Happy Feet". Loose: small differences in a longer title, or the only film of that year when the
// service found it by another name.
// When two films share a title and a year, g (genre letters, if the guide knows the film) and how well known each is decide.
const GID={28:'a',12:'v',16:'n',35:'c',80:'k',18:'d',14:'f',27:'h',9648:'m',10402:'u',10749:'r',878:'s',53:'t',10752:'w',10751:'y',37:'b',36:'o'};
export function pick(R,n,y,g=''){const T=r=>[r.title,r.original_title].filter(Boolean),near=R.filter(r=>!y||!yr(r)||Math.abs(yr(r)-y)<2).sort((a,b)=>y?Math.abs(yr(a)-y)-Math.abs(yr(b)-y):0);const l=near.filter(r=>T(r).some(t=>norm(t)===norm(n))),known=r=>Math.log10((r.vote_count||0)+1),fit=r=>{const c=(r.genre_ids||[]).map(i=>GID[i]);return c.filter(x=>x&&g.includes(x)).length-c.filter(x=>x&&!g.includes(x)).length*.5};if(!l.length)return 0;const top=l.filter(r=>yr(r)===yr(l[0]));return top.sort((a,b)=>(g?fit(b)-fit(a):0)+known(b)-known(a))[0].id}
export function loose(R,n,y){if(!y)return 0;const q=words(n),near=R.filter(r=>Math.abs(yr(r)-y)<2),T=r=>[r.title,r.original_title].filter(Boolean).map(words),like=w=>{const a=new Set(q),b=new Set(w),i=[...a].filter(x=>b.has(x)).length;return i/(a.size+b.size-i)};
  const c=near.map(r=>[Math.max(...T(r).map(like)),r]).sort((a,b)=>b[0]-a[0])[0];if(c&&q.length>2&&c[0]>=.6)return c[1].id;
  const same=near.filter(r=>yr(r)===y);return same.length===1&&R[0]===same[0]&&T(same[0]).every(w=>!w.some(x=>q.includes(x)))?same[0].id:0}
export function movies(env){const J=env.MOVIE_SOURCE||'https://jebaverse.pages.dev/api',WD=env.WIKIDATA||'https://www.wikidata.org/w/api.php',own=!!env.TMDB_TOKEN;
  const get=async(u,h={})=>{const r=await fetch(u,{headers:{accept:'application/json',...h},signal:AbortSignal.timeout(9000)}).catch(()=>null);return r?.ok?r.json().catch(()=>null):null},tm=(p,q)=>get(`${env.TMDB_BASE||'https://api.themoviedb.org/3'}${p}?${new URLSearchParams(q)}`,{authorization:'Bearer '+env.TMDB_TOKEN}),wd=q=>get(`${WD}?${new URLSearchParams({format:'json',...q})}`,{'user-agent':'Castlist/1.0 (https://castlist.pages.dev)'});
  const search=(n,y)=>own?tm('/search/movie',{query:n,...(y?{primary_release_year:y}:{})}):get(`${J}/search?q=${encodeURIComponent(n.slice(0,120))}`);
  // Short titles drown in a search with no year. Wikidata knows each film's year and its TMDB number. null: could not ask.
  const wiki=async(n,y)=>{if(!y)return 0;const s=await wd({action:'query',list:'search',srlimit:20,srsearch:`inlabel:"${n.replace(/["\\]/g,' ')}" ${y} haswbstatement:P4947`});if(!s?.query)return null;const ids=s.query.search.map(x=>x.title);if(!ids.length)return 0;
    const e=await wd({action:'wbgetentities',ids:ids.join('|'),props:'labels|aliases|claims'});if(!e?.entities)return null;const N=norm(n);let best=0,gap=2;
    for(const x of Object.values(e.entities)){const names=[...Object.values(x.labels||{}).map(l=>l.value),...Object.values(x.aliases||{}).flat().map(l=>l.value)];if(!names.some(v=>norm(v)===N))continue;const g=Math.min(9,...(x.claims?.P577||[]).map(c=>Math.abs(+(c.mainsnak?.datavalue?.value?.time||'').slice(1,5)-y)).filter(v=>v===v));const id=+x.claims?.P4947?.[0]?.mainsnak?.datavalue?.value;if(id&&g<gap){best=id;gap=g}}return best};
  // null: could not ask. 0: no such film.
  const find=async(n,y,g='')=>{let s=await search(n,own?y:0);if(own&&y&&s&&!s.results?.length)s=await search(n);if(!s)return null;const R=s.results||[],a=pick(R,n,y,g);if(a)return a;const w=own?0:await wiki(n,y);return w||loose(R,n,y)||(w===null?null:0)};
  return{find,film:id=>own?tm('/movie/'+id,{append_to_response:'credits,images',include_image_language:'null,en'}):get(`${J}/movie/${id}`)}}
