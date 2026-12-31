import{json,codes,norm,sameSite,tables}from'../_lib.js';
import{movies}from'../_movies.js';
// Genres, director and official poster for up to 16 films, from TMDB. Uses a TMDB token if this site has one,
// otherwise JEBAVERSE's lookup (see _movies.js). Answers are cached in the database.
export const onRequestPost=async({request,env})=>{if(!sameSite(request))return json({error:'origin'},403);
  const b=await request.json().catch(()=>({})),L=(Array.isArray(b.films)?b.films:[]).slice(0,16).map(f=>({n:String(f.n).slice(0,160),y:+f.y||0,g:/^[a-z]{1,8}$/.test(f.g)?f.g:'',t:Number.isInteger(f.t)?f.t:0})),out={},add=[];if(!L.length)return json({films:out});
  const M=movies(env);await tables(env.DB);
  const key=f=>norm(f.n)+'|'+f.y,{results}=await env.DB.prepare(`SELECT k,g,dir,p FROM films3 WHERE k IN (${L.map((_,i)=>'?'+(i+1)).join()})`).bind(...L.map(key)).all();for(const r of results)out[r.k]=[r.g,r.dir,r.p];
  await Promise.all(L.filter(f=>!out[key(f)]).map(async f=>{const id=await M.find(f.n,f.y,f.g);if(id===null)return;const d=id?await M.film(id):null;if(id&&!d)return;const v=[d?codes(d.genres):'',d?.credits?.crew?.find(p=>p.job==='Director')?.name||'',String(d?.poster_path||'').replace('/','')];out[key(f)]=v;add.push([key(f),...v])}));
  if(add.length)await env.DB.batch(add.map(v=>env.DB.prepare('INSERT INTO films3(k,g,dir,p) VALUES(?1,?2,?3,?4) ON CONFLICT DO NOTHING').bind(...v)));
  return json({films:out})};
