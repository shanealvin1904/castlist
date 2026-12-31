import{json,codes,norm,sameSite,tables}from'../_lib.js';
// Genres, director and official poster for up to 16 films, from TMDB. Uses a TMDB token if this site has one,
// otherwise asks JEBAVERSE (same owner), whose server holds the key. Answers are cached in the database.
export const onRequestPost=async({request,env})=>{if(!sameSite(request))return json({error:'origin'},403);
  const b=await request.json().catch(()=>({})),L=(Array.isArray(b.films)?b.films:[]).slice(0,16).map(f=>({n:String(f.n).slice(0,160),y:+f.y||0,t:Number.isInteger(f.t)?f.t:0})),out={},add=[];if(!L.length)return json({films:out});
  const J=env.MOVIE_SOURCE||'https://jebaverse.pages.dev/api',own=!!env.TMDB_TOKEN;await tables(env.DB);
  const get=async(u,h={})=>{const r=await fetch(u,{headers:{accept:'application/json',...h},signal:AbortSignal.timeout(9000)}).catch(()=>null);return r?.ok?r.json().catch(()=>null):null};
  const T=(p,q={})=>own?get(`${env.TMDB_BASE||'https://api.themoviedb.org/3'}${p}?${new URLSearchParams(q)}`,{authorization:'Bearer '+env.TMDB_TOKEN}):p==='/search/movie'?get(`${J}/search?q=${encodeURIComponent(q.query.slice(0,120))}`):get(J+p);
  const key=f=>norm(f.n)+'|'+f.y,{results}=await env.DB.prepare(`SELECT k,g,dir,p FROM films WHERE k IN (${L.map((_,i)=>'?'+(i+1)).join()})`).bind(...L.map(key)).all();for(const r of results)out[r.k]=[r.g,r.dir,r.p];
  await Promise.all(L.filter(f=>!out[key(f)]).map(async f=>{let s=own&&f.y?await T('/search/movie',{query:f.n,primary_release_year:f.y}):null;if(!s?.results?.length)s=await T('/search/movie',{query:f.n});if(!s)return;
    const R=(s.results||[]).filter(r=>!f.y||!r.release_date||Math.abs(+r.release_date.slice(0,4)-f.y)<2),same=r=>[r.title,r.original_title].some(t=>norm(t||'')===norm(f.n)),id=(R.find(same)||R[0])?.id;
    const d=id?await T('/movie/'+id,{append_to_response:'credits'}):null;if(id&&!d)return;const v=[d?codes(d.genres):'',d?.credits?.crew?.find(p=>p.job==='Director')?.name||'',String(d?.poster_path||'').replace('/','')];out[key(f)]=v;add.push([key(f),...v])}));
  if(add.length)await env.DB.batch(add.map(v=>env.DB.prepare('INSERT INTO films(k,g,dir,p) VALUES(?1,?2,?3,?4) ON CONFLICT DO NOTHING').bind(...v)));
  return json({films:out})};
