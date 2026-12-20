// JobHunter07 hosted Storybook MCP — read-only design-system knowledge for agents.
// QA #24 (Brian 2026-12-20): static Storybook Pages for humans + always-on MCP
// Worker for agents, Cloudflare free tier. No secrets; data source is the
// published Storybook index at design.jobhunter07.com (cached, TTL 300s).
const INDEX_URL = 'https://design.jobhunter07.com/index.json';
const STORYBOOK_URL = 'https://design.jobhunter07.com';
const TTL_MS = 300_000;
let cache = { at: 0, entries: null };

export const TOKENS = {
  deepSage: '#1E3A2C', sage: '#446B54', sageDark: '#2C4A3B', sageTint: '#DCE7D8',
  burntOrange: '#E86A2C', clay: '#B96A32', gold: '#E9B44C', cream: '#F7F1E3',
  paper: '#FDFBF6', ink: '#22301F', muted: '#5C645B', border: '#E7E2D4', white: '#FFFFFF',
  typography: 'Georgia/DM Serif Display headings (Title Case), DM Sans body (sentence case)',
  source: 'design repo src/design/tokens/theme.ts (QA #23 canonical)',
};

export const INSTRUCTIONS = `# JobHunter07 Design System — Agent Instructions
Storybook: ${STORYBOOK_URL} — Foundations → Shared Components → Root → Hunt → Bounty → Blog → Admin.
Everything visual goes in design Storybook, even images; guidelines/rules, not a story per post.
Foundations (all sites inherit): lighter sage green + burnt-orange fire accents; NO default blue/purple;
Title Case headings, sentence-case body; one thing per screen (assume bad ADD, UI holds the hand);
white Hunt cards not cream; "Skills needed" not "Gaps"; same Hunt compass logo every site.
Hero Standard (Blog > Infographics): code-generated heroes primary, 1600x1000, gradient sage,
category pill top-left, accent rule, title left Georgia bold <=3 lines, JOBHUNTER07 label letter-spaced,
motif right (21-motif library); infographic-first inlines (>=2 data infographics), flux human photo
only where a face earns it. Palette: Deep Sage #1E3A2C, Sage #446B54, Burnt Orange #E86A2C,
Clay #B96A32, Gold #E9B44C, Cream #F7F1E3.
Voice: Brian/editorial only publicly; never reveal internal content-production process;
no coin wording on Bounty/Admin, seeker coins unmentioned while OFF; seekers hunt free forever.
Process: Mock → Storybook (design repo) → OpenSpec (design.md references Storybook) → TDD →
build → compare Storybook vs actual screenshots → deploy only if matches; Playwright gate before deploy.
Before building UI: query this MCP (docs-list / stories-find-by-component / tokens) and reuse.`;

export const TOOLS = [
  { name: 'docs-list', description: 'List design-system docs/stories from published Storybook index, optionally filtered by section (Foundations, Shared Components, Root, Hunt, Bounty, Blog, Admin).',
    inputSchema: { type: 'object', properties: { section: { type: 'string' } } } },
  { name: 'docs-show', description: 'Show one story/doc by id or title search: metadata + Storybook URL.',
    inputSchema: { type: 'object', properties: { id: { type: 'string' }, query: { type: 'string' } } } },
  { name: 'stories-find-by-component', description: 'Find stories matching a component/title query.',
    inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } },
  { name: 'get-storybook-story-instructions', description: 'Global design guidelines: Foundations, Hero Standard, voice, process rules for agents building UI/stories.',
    inputSchema: { type: 'object', properties: {} } },
  { name: 'tokens', description: 'Canonical design tokens (colors/typography). Optional name filter.',
    inputSchema: { type: 'object', properties: { name: { type: 'string' } } } },
];

async function entries(fetchFn = fetch) {
  if (cache.entries && Date.now() - cache.at < TTL_MS) return cache.entries;
  const r = await fetchFn(INDEX_URL, { cf: { cacheTtl: 300 } });
  if (!r.ok) throw new Error(`Storybook index ${r.status}`);
  const j = await r.json();
  cache = { at: Date.now(), entries: Object.values(j.entries || {}) };
  return cache.entries;
}
const slim = (e) => ({ id: e.id, title: e.title, name: e.name, type: e.type,
  url: `${STORYBOOK_URL}/?path=/story/${e.id}` });
const text = (s) => ({ content: [{ type: 'text', text: typeof s === 'string' ? s : JSON.stringify(s, null, 2) }] });

export async function callTool(name, args = {}, fetchFn = fetch) {
  if (name === 'get-storybook-story-instructions') return text(INSTRUCTIONS);
  if (name === 'tokens') {
    if (args.name) { const k = Object.keys(TOKENS).find((x) => x.toLowerCase() === String(args.name).toLowerCase());
      return text(k ? { [k]: TOKENS[k] } : { error: `unknown token ${args.name}`, tokens: TOKENS }); }
    return text(TOKENS);
  }
  const all = await entries(fetchFn);
  if (name === 'docs-list') {
    const list = args.section ? all.filter((e) => e.title.toLowerCase().startsWith(String(args.section).toLowerCase())) : all;
    return text({ count: list.length, entries: list.map(slim) });
  }
  if (name === 'stories-find-by-component') {
    const q = String(args.query || '').toLowerCase();
    return text({ count: all.filter((e) => `${e.title} ${e.name}`.toLowerCase().includes(q)).length,
      entries: all.filter((e) => `${e.title} ${e.name}`.toLowerCase().includes(q)).map(slim) });
  }
  if (name === 'docs-show') {
    const q = String(args.id || args.query || '').toLowerCase();
    const hit = all.find((e) => e.id.toLowerCase() === q) ||
      all.find((e) => `${e.title} ${e.name}`.toLowerCase().includes(q));
    return text(hit ? slim(hit) : { error: `not found: ${q}` });
  }
  throw new Error(`unknown tool ${name}`);
}

export async function handleRpc(req, fetchFn = fetch) {
  const { id, method, params } = req || {};
  try {
    if (method === 'initialize') return { jsonrpc: '2.0', id, result: {
      protocolVersion: params?.protocolVersion || '2025-03-26',
      capabilities: { tools: {} },
      serverInfo: { name: 'jobhunter07-storybook', version: '1.0.0' },
      instructions: 'Read-only JobHunter07 design system. Query before building UI.' } };
    if (method === 'ping') return { jsonrpc: '2.0', id, result: {} };
    if (method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: TOOLS } };
    if (method === 'tools/call') return { jsonrpc: '2.0', id,
      result: await callTool(params?.name, params?.arguments || {}, fetchFn) };
    if (method?.startsWith('notifications/')) return null;
    return { jsonrpc: '2.0', id, error: { code: -32601, message: `method not found ${method}` } };
  } catch (e) {
    return { jsonrpc: '2.0', id, error: { code: -32603, message: String(e.message || e) } };
  }
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === 'GET') return new Response(
      `JobHunter07 Storybook MCP (read-only). POST JSON-RPC MCP to /mcp. Storybook: ${STORYBOOK_URL}\nTools: ${TOOLS.map((t) => t.name).join(', ')}\n`,
      { headers: { 'content-type': 'text/plain' } });
    if (request.method !== 'POST') return new Response('method not allowed', { status: 405 });
    let body; try { body = await request.json(); } catch { return Response.json(
      { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'parse error' } }, { status: 400 }); }
    const out = await handleRpc(body);
    if (!out) return new Response(null, { status: 202 });
    return Response.json(out);
  },
};
