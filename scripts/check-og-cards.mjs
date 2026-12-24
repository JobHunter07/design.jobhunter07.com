import fs from 'node:fs';
const sites=['root','hunt','bounty','blog','themes','support','admin','design'];
let fail=0;
for(const s of sites){const p=`public/og/og-${s}-v2.png`;
 if(!fs.existsSync(p)){console.error('missing',p);fail++;continue}
 const b=fs.readFileSync(p);const w=b.readUInt32BE(16),h=b.readUInt32BE(20);
 if(w!==1200||h!==630||b.length>300000){console.error('bad',p,w,h,b.length);fail++}}
const main=fs.readFileSync('.storybook/main.ts','utf8');
for(const t of ['og:image','twitter:card','summary_large_image','og-design-v2.png','og:image:alt']) if(!main.includes(t)){console.error('meta missing',t);fail++}
const story='src/stories/foundations/OgCards.stories.tsx';
if(!fs.existsSync(story)){console.error('missing story');fail++}
process.exit(fail?1:0);
