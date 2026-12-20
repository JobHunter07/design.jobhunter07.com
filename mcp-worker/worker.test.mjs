import assert from 'node:assert';
import { handleRpc, TOOLS } from './worker.js';
const fakeFetch = async () => ({ ok: true, json: async () => ({ entries: {
  'foundations-color--light': { id: 'foundations-color--light', title: 'Foundations/Color', name: 'Light', type: 'story' },
  'blog-infographics--hero-standard': { id: 'blog-infographics--hero-standard', title: 'Blog/Infographics', name: 'Hero Standard', type: 'story' },
} }) });
let r = await handleRpc({ id: 1, method: 'initialize', params: {} }, fakeFetch);
assert.equal(r.result.serverInfo.name, 'jobhunter07-storybook');
r = await handleRpc({ id: 2, method: 'tools/list' }, fakeFetch);
assert.deepEqual(r.result.tools.map(t => t.name),
  ['docs-list','docs-show','stories-find-by-component','get-storybook-story-instructions','tokens']);
assert.equal(TOOLS.length, 5);
r = await handleRpc({ id: 3, method: 'tools/call', params: { name: 'docs-list', arguments: { section: 'Foundations' } } }, fakeFetch);
assert.match(r.result.content[0].text, /foundations-color--light/);
assert.doesNotMatch(r.result.content[0].text, /hero-standard/);
r = await handleRpc({ id: 4, method: 'tools/call', params: { name: 'docs-show', arguments: { query: 'hero' } } }, fakeFetch);
assert.match(r.result.content[0].text, /design\.jobhunter07\.com\/\?path=\/story\/blog-infographics--hero-standard/);
r = await handleRpc({ id: 5, method: 'tools/call', params: { name: 'tokens', arguments: { name: 'deepSage' } } }, fakeFetch);
assert.match(r.result.content[0].text, /#1E3A2C/);
r = await handleRpc({ id: 6, method: 'tools/call', params: { name: 'get-storybook-story-instructions', arguments: {} } }, fakeFetch);
assert.match(r.result.content[0].text, /Hero Standard/);
r = await handleRpc({ id: 7, method: 'nope' }, fakeFetch);
assert.equal(r.error.code, -32601);
console.log('qa24 mcp worker tests: 8/8 pass');
