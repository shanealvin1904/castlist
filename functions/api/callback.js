import{cookies,setCookie,seal,oauthOn,lb}from'../_lib.js';
export const onRequestGet=async({request,env})=>{const u=new URL(request.url),go=(h,c)=>{const r=new Response(null,{status:302,headers:{location:u.origin+'/#'+h}});r.headers.append('set-cookie',setCookie('st','',0));if(c)r.headers.append('set-cookie',c);return r};
  const code=u.searchParams.get('code'),st=u.searchParams.get('state');if(!oauthOn(env)||!code||!st||st!==cookies(request).st)return go('connect-failed');
  try{const t=await fetch(lb(env)+'/auth/token',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded',accept:'application/json'},body:new URLSearchParams({grant_type:'authorization_code',code,redirect_uri:u.origin+'/api/callback',client_id:env.LB_CLIENT_ID,client_secret:env.LB_CLIENT_SECRET})});
    if(!t.ok)return go('connect-failed');const k=await t.json(),m=await fetch(lb(env)+'/me',{headers:{authorization:'Bearer '+k.access_token,accept:'application/json'}});if(!m.ok)return go('connect-failed');
    const a=await m.json(),p=a.member||a;if(!p.id)return go('connect-failed');const age=Math.min(+k.expires_in||3600,86400);
    return go('connected',setCookie('lb',await seal(env,{t:k.access_token,id:p.id,name:String(p.username||p.displayName||'').slice(0,24),exp:Date.now()+age*1000}),age))}catch{return go('connect-failed')}};
