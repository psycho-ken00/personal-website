import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
import {projects} from '../src/data.js';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const template=readFileSync(join(root,'index.html'),'utf8');
for(const project of projects){
 const directory=join(root,'projects',project.slug);mkdirSync(directory,{recursive:true});
 const html=template.replace('<title>陈泽锋 Zefeng Chen | AI Product · User Research · Human Factors</title>',`<title>${project.title} | Zefeng Chen Portfolio</title>`).replace('陈泽锋的 AI 产品、用户研究与人因工程作品集。',project.summary).replace('content="陈泽锋 Zefeng Chen | AI Product · User Research · Human Factors"',`content="${project.title} | Zefeng Chen Portfolio"`).replace('content="连接人、技术与产品价值。查看项目、研究经历与联系方式。"',`content="${project.summary}"`);
 writeFileSync(join(directory,'index.html'),html);
}
