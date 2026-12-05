import fs from 'node:fs';
const [apw,training]=process.argv.slice(2);for(const u of [apw,training])if(!u||new URL(u).protocol!=='https:')throw Error('Provide two HTTPS URLs: APW then Training Center');
for(const file of ['apw/src/index.html','training-center/dist/index.html']){let s=fs.readFileSync(file,'utf8');s=s.replaceAll('https://american-pro-wrestling-wv.amay93124.chatgpt.site',apw.replace(/\/$/,''));s=s.replaceAll('https://wrestling-training-center.amay93124.chatgpt.site',training.replace(/\/$/,''));fs.writeFileSync(file,s);}console.log('Cross-site links updated; rebuild APW.');
