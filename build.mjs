import {readFileSync,readdirSync,writeFileSync} from "node:fs";
const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',jpg:'image/jpeg'};
const files={};
for(const f of readdirSync('public')){
 const type=types[f.split('.').pop()];if(!type)continue;
 files['/'+f]=[type,readFileSync('public/'+f,'base64')];
}
writeFileSync('worker.mjs','const files='+JSON.stringify(files)+';\n'+`export default {async fetch(request){
 const path=new URL(request.url).pathname, entry=files[path==='/'?'/index.html':path];
 if(!entry)return new Response("Not found",{status:404});
 const headers={'Content-Type':entry[0],'Cache-Control':'no-cache','Referrer-Policy':'no-referrer','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff'};
 return new Response(request.method==='HEAD'?null:Uint8Array.from(atob(entry[1]),c=>c.charCodeAt(0)),{headers})
}}`)
