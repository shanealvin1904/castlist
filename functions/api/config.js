import{json,session,oauthOn}from'../_lib.js';
export const onRequestGet=async({request,env})=>json({films:true,oauth:oauthOn(env),user:(await session(request,env))?.name||null});
