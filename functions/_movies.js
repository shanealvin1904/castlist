// Film data: straight from TMDB if this site has a token, otherwise through JEBAVERSE, whose server holds the key.
import{norm}from'./_lib.js';
export function movies(env){const J=env.MOVIE_SOURCE||'https://jebaverse.pages.dev/api',own=!!env.TMDB_TOKEN;
  const get=async(u,h={})=>{const r=await fetch(u,{headers:{accept:'application/json',...h},signal:AbortSignal.timeout(9000)}).catch(()=>null);return r?.ok?r.json().catch(()=>null):null},tm=(p,q)=>get(`${env.TMDB_BASE||'https://api.themoviedb.org/3'}${p}?${new URLSearchParams(q)}`,{authorization:'Bearer '+env.TMDB_TOKEN});
  const search=(n,y)=>own?tm('/search/movie',{query:n,...(y?{primary_release_year:y}:{})}):get(`${J}/search?q=${encodeURIComponent(n.slice(0,120))}`);
  // null: could not ask. 0: no such film.
  const find=async(n,y)=>{let s=await search(n,own?y:0);if(own&&y&&s&&!s.results?.length)s=await search(n);if(!s)return null;const R=(s.results||[]).filter(r=>!y||!r.release_date||Math.abs(+r.release_date.slice(0,4)-y)<2),same=r=>[r.title,r.original_title].some(t=>norm(t||'')===norm(n));return(R.find(same)||R[0])?.id||0};
  return{find,film:id=>own?tm('/movie/'+id,{append_to_response:'credits,images',include_image_language:'null,en'}):get(`${J}/movie/${id}`)}}
