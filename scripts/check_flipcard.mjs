// FlipCard contract (Refs #26): Hunt FlipCard Storybook states.
import { readFileSync, existsSync } from 'node:fs';
const read=(p)=>existsSync(p)?readFileSync(p,'utf8'):'';
let fail=0; const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m); if(!c)fail++;};
const fc=read('src/components/cards/FlipCard.tsx'), css=read('src/components/cards/FlipCard.css'), story=read('src/stories/hunt/FlipCard.stories.tsx'), notices=read('THIRD_PARTY_NOTICES.md'), pkg=JSON.parse(read('package.json')||'{}');
ok(fc.includes('React Bits')&&fc.includes('Commons Clause'),'attribution header');
ok(notices.includes('Commons Clause'),'notices entry');
ok(Boolean(pkg.dependencies && pkg.dependencies.motion),'motion dependency');
for(const s of ['FrontState','BackState','DragFlick','ReducedMotion','Phone','InnerButtonDoesNotFlip']) ok(story.includes(s),'story state '+s);
ok(fc.includes('stiffness = 170')&&fc.includes('damping = 20')&&fc.includes('perspective = 1100'),'spring + perspective');
ok(fc.includes('aria-pressed={shown}')&&css.includes('touch-action: pan-y')&&css.includes('min-height: 48px'),'aria-pressed + pan-y + 48px');
ok(css.includes('grid-area: 1 / 1'),'auto height grid faces');
process.exit(fail?1:0);
