import {readdirSync} from 'node:fs';
import {resolve} from 'node:path';
const pages=readdirSync('projects',{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>resolve('projects',x.name,'index.html'));
export default {base:process.env.SITE_BASE||'/',appType:'mpa',build:{rollupOptions:{input:[resolve('index.html'),...pages]}}};
