// Keeps the server's list of valid characters in step with public/data.js. Runs before dev and deploy.
import{readFileSync,writeFileSync}from'node:fs';import vm from'node:vm';
const c={};vm.createContext(c);vm.runInContext(readFileSync('public/data.js','utf8')+readFileSync('public/study.js','utf8')+';out={ids:CAST.map(c=>c.id),cast:CAST.map(c=>[c.id,c.n,c.film,c.y,c.g.includes("n")?1:0])}',c);
if(new Set(c.out.ids).size!==c.out.ids.length)throw Error('Two characters share an id');
writeFileSync('functions/_ids.js','export default '+JSON.stringify([...c.out.ids])+';\n');console.log(c.out.ids.length+' characters');
