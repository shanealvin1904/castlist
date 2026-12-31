import{json,owner,sameSite,tables}from'../_lib.js';
import IDS from'../_ids.js';
const now=async db=>{await tables(db);const r=await db.prepare('SELECT take,COUNT(*) c FROM roles GROUP BY take ORDER BY take DESC LIMIT 1').first();return!r?1:r.c>=IDS.length?r.take+1:r.take};
async function list(db,me,take){const{results}=await db.prepare('SELECT take,id,name,period,owner FROM roles WHERE take=?1 OR owner=?2').bind(take,me).all();
  return{take,roles:results.map(r=>({id:r.id,name:r.name,take:r.take,...(r.owner===me?{mine:1,period:r.period}:{})}))}}
const reply=(o,b,s)=>json(b,s,o.cookie?{'set-cookie':o.cookie}:{});
export const onRequestGet=async({request,env})=>{const o=await owner(request);return reply(o,await list(env.DB,o.id,await now(env.DB)))};
export const onRequestPost=async({request,env})=>{if(!sameSite(request))return json({error:'origin'},403);const o=await owner(request),b=await request.json().catch(()=>({})),period=String(b.period);
  if(!IDS.includes(b.id)||!/^(all|recent|\d{4})$/.test(period))return json({error:'bad'},400);const name=String(b.name||'').replace(/[\p{C}<>]/gu,'').trim().slice(0,24)||'Someone',take=await now(env.DB);
  const n=await env.DB.prepare('SELECT COUNT(DISTINCT period) c FROM roles WHERE owner=?1 AND period<>?2').bind(o.id,period).first();if(n.c>=12)return reply(o,{error:'limit'},429);
  // The database itself refuses a second owner for the same role, even if two people press at once.
  const r=await env.DB.prepare('INSERT INTO roles(take,id,owner,period,name,at) VALUES(?1,?2,?3,?4,?5,?6) ON CONFLICT DO NOTHING').bind(take,b.id,o.id,period,name,new Date().toISOString()).run();
  const ok=r.meta.changes>0;if(ok)await env.DB.prepare('DELETE FROM roles WHERE owner=?1 AND period=?2 AND NOT(take=?3 AND id=?4)').bind(o.id,period,take,b.id).run();
  return reply(o,{ok,...await list(env.DB,o.id,await now(env.DB))},ok?200:409)};
export const onRequestDelete=async({request,env})=>{if(!sameSite(request))return json({error:'origin'},403);const o=await owner(request);await tables(env.DB);await env.DB.prepare('DELETE FROM roles WHERE owner=?1').bind(o.id).run();return reply(o,await list(env.DB,o.id,await now(env.DB)))};
