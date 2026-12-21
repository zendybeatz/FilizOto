import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const u=new URL(process.argv[2]);
if(u.protocol!=='https:'||u.search||u.hash||u.username||u.password)throw Error('Geçerli HTTPS adresi gerekli');
const next=u.href.replace(/\/?$/,'/');
const old=fs.readFileSync('index.html','utf8').match(/rel="canonical" href="([^"]+)"/)[1];
for(const f of fs.readdirSync('.').filter(x=>/\.html$|^robots\.txt$|^sitemap\.xml$/.test(x))){
 fs.writeFileSync(f,fs.readFileSync(f,'utf8').replaceAll(old,next))
}
console.log(next);
