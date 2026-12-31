import{setCookie,random,oauthOn,lb}from'../_lib.js';
// The member types their password on Letterboxd, never here.
export const onRequestGet=({request,env})=>{const o=new URL(request.url).origin;if(!oauthOn(env))return Response.redirect(o+'/',302);
  const st=random(),u=new URL(lb(env)+'/auth/authorize');u.search=new URLSearchParams({response_type:'code',client_id:env.LB_CLIENT_ID,redirect_uri:o+'/api/callback',state:st,...(env.LB_SCOPE?{scope:env.LB_SCOPE}:{})});
  return new Response(null,{status:302,headers:{location:u.href,'set-cookie':setCookie('st',st,600)}})};
