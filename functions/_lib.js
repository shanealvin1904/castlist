export const json=(o,s=200,h={})=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json','cache-control':'no-store',...h}});
export const cookies=r=>Object.fromEntries((r.headers.get('cookie')||'').split(/; */).filter(Boolean).map(c=>{const i=c.indexOf('=');return[c.slice(0,i),c.slice(i+1)]}));
export const setCookie=(n,v,age)=>`${n}=${v}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`;
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
export const random=()=>b64(crypto.getRandomValues(new Uint8Array(24)));
export const sha=async s=>b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))).slice(0,32);
export const sameSite=r=>{const o=r.headers.get('origin');return!o||o===new URL(r.url).origin};
// Who is asking: this browser, known only by a random cookie.
export async function owner(r){const c=cookies(r).did;if(/^[\w-]{32}$/.test(c||''))return{id:'d:'+await sha(c)};const n=random();return{id:'d:'+await sha(n),cookie:setCookie('did',n,31536000)}}
const G={action:'a',adventure:'v',animation:'n',comedy:'c',crime:'k',drama:'d',fantasy:'f',horror:'h',mystery:'m',music:'u',romance:'r','science fiction':'s',thriller:'t',war:'w',family:'y',western:'b',history:'o'};
export const codes=l=>[...new Set((l||[]).map(g=>G[String(g.name||g).toLowerCase()]).filter(Boolean))].slice(0,3).join('');
export const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,'and').replace(/[^\p{L}\p{M}\p{N}]/gu,'');
// Creates the tables the first time the site runs, so a fresh database needs no setup.
let made;export const tables=db=>made??=db.batch([db.prepare('CREATE TABLE IF NOT EXISTS roles ( take INTEGER NOT NULL, id TEXT NOT NULL, owner TEXT NOT NULL, period TEXT NOT NULL, name TEXT NOT NULL, at TEXT NOT NULL, PRIMARY KEY (take, id))'),
  db.prepare('CREATE INDEX IF NOT EXISTS roles_owner ON roles (owner, period)'),
  db.prepare('CREATE TABLE IF NOT EXISTS films (k TEXT PRIMARY KEY, g TEXT NOT NULL, dir TEXT NOT NULL, p TEXT NOT NULL)')]).catch(e=>{made=null;throw e});
