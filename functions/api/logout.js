import{json,session,setCookie,sameSite,lb}from'../_lib.js';
export const onRequestPost=async({request,env,waitUntil})=>{if(!sameSite(request))return json({error:'origin'},403);const s=await session(request,env);
  if(s)waitUntil(fetch(lb(env)+'/auth/revoke',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded',authorization:'Bearer '+s.t},body:new URLSearchParams({token:s.t,client_id:env.LB_CLIENT_ID,client_secret:env.LB_CLIENT_SECRET})}).catch(()=>{}));
  return json({ok:1},200,{'set-cookie':setCookie('lb','',0)})};
