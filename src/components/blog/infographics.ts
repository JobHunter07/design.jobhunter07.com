// Mirrored from blog src/lib/infographics.mjs (QA #21); keep in sync.
type Spec = { type?: string; title?: string; subtitle?: string; data?: string; old?: string; new?: string; score?: string };
// QA #21 infographic-first inlines (Brian 2026-12-20): code-generated SVG
// templates. Data in -> SVG out, zero neurons, unique because the data is.
// Flux is reserved for the hero photo (1/post); data-shaped inline visuals
// render here. Design source of truth: design.jobhunter07.com Storybook,
// Blog > Infographics. Keep templates in sync with that repo.
export const INFOGRAPHIC_TYPES = ["bars", "timeline", "gates", "fit", "compare", "share", "hero"];
const C = { panel: "#1e3a2c", deep: "#142a1f", cream: "#f7f5ee", sage: "#7fc97f", sage2: "#3e7d4e", gold: "#e8c04c", fire: "#e07840", clay: "#c75b1f", muted: "#b9cdbd", line: "#35543f" };
export const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const T = (x: number, y: number, s: unknown, size = 28, fill = C.cream, weight = "normal", anchor = "start") =>
  `<text x="${x}" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const wrap = (s: unknown, n: number) => { const w = String(s).split(/\s+/); const lines: string[] = []; let cur = "";
  for (const word of w) { if ((cur + " " + word).trim().length > n && cur) { lines.push(cur); cur = word; } else cur = (cur + " " + word).trim(); }
  if (cur) lines.push(cur); return lines.slice(0, 3); };
function frame(title: unknown, subtitle: unknown, body: string, h = 630) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 ${h}" role="img" aria-label="${esc(title)}">`
    + `<rect width="1200" height="${h}" rx="24" fill="${C.panel}"/>`
    + `<rect width="1200" height="10" fill="${C.clay}"/>`
    + T(56, 72, String(title || "").toUpperCase(), 25, "#e8a04c", "bold")
    + (subtitle ? T(56, 112, subtitle, 24, C.muted) : "")
    + body
    + T(56, h - 34, "JobHunter07 · One-and-Done Matching", 20, C.muted)
    + `</svg>`;
}
const pairs = (data: unknown): [string, string][] => String(data || "").split(";").map((p) => p.trim()).filter(Boolean)
  .map((p) => { const i = p.lastIndexOf(":"); return i < 0 ? [p, ""] : [p.slice(0, i).trim(), p.slice(i + 1).trim()]; });
const items = (data: unknown): string[] => String(data || "").split("|").map((s) => s.trim()).filter(Boolean);

function bars(spec: Spec) {
  const rows = pairs(spec.data).slice(0, 5);
  const nums = rows.map((r) => parseFloat(r[1]) || 0);
  const max = Math.max(...nums, 1);
  const bw = Math.min(190, (1088 - (rows.length - 1) * 36) / Math.max(rows.length, 1));
  const colors = [C.sage, C.gold, C.fire, C.sage, C.gold];
  let b = "";
  rows.forEach((r, i) => {
    const x = 56 + i * (bw + 36), bh = Math.max(14, (nums[i] / max) * 300), y = 500 - bh;
    b += T(x + bw / 2, y - 18, r[1], 40, colors[i % 5], "bold", "middle");
    b += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="${colors[i % 5]}" opacity="0.92"/>`;
    wrap(r[0], 16).forEach((l, j) => { b += T(x + bw / 2, 538 + j * 28, l, 22, C.cream, "normal", "middle"); });
  });
  b += `<line x1="56" y1="500" x2="1144" y2="500" stroke="${C.line}" stroke-width="3"/>`;
  return frame(spec.title, spec.subtitle, b);
}
function timeline(spec: Spec) {
  const steps = items(spec.data).slice(0, 4).map((s) => { const i = s.indexOf(":"); return i < 0 ? [s, ""] : [s.slice(0, i).trim(), s.slice(i + 1).trim()]; });
  let b = `<line x1="90" y1="330" x2="1110" y2="330" stroke="${C.sage2}" stroke-width="8" stroke-linecap="round"/>`;
  steps.forEach((s, i) => {
    const x = steps.length === 1 ? 600 : 150 + i * (900 / (steps.length - 1));
    b += `<circle cx="${x}" cy="330" r="44" fill="${i === steps.length - 1 ? C.clay : C.sage2}"/><circle cx="${x}" cy="330" r="17" fill="${C.cream}"/>`;
    wrap(s[0], 18).forEach((l, j) => { b += T(x, 238 + j * 34, l, 29, C.cream, "bold", "middle"); });
    wrap(s[1], 24).forEach((l, j) => { b += T(x, 428 + j * 30, l, 22, C.muted, "normal", "middle"); });
  });
  return frame(spec.title, spec.subtitle, b);
}
function gates(spec: Spec) {
  const g = items(spec.data).slice(0, 5);
  const bw = (1088 - (g.length - 1) * 28) / Math.max(g.length, 1);
  let b = "";
  g.forEach((name, i) => {
    const x = 56 + i * (bw + 28);
    b += `<rect x="${x}" y="230" width="${bw}" height="210" rx="18" fill="${C.deep}" stroke="${C.sage2}" stroke-width="3"/>`;
    b += `<circle cx="${x + bw / 2}" cy="300" r="34" fill="${C.sage2}"/>` + T(x + bw / 2, 314, "✓", 38, C.cream, "bold", "middle");
    wrap(name, 14).forEach((l, j) => { b += T(x + bw / 2, 382 + j * 30, l, 24, C.cream, "bold", "middle"); });
    if (i < g.length - 1) b += T(x + bw + 14, 345, "›", 44, C.fire, "bold", "middle");
  });
  b += T(600, 530, "All five pass, or there is no match.", 27, C.gold, "bold", "middle");
  return frame(spec.title || "Five Hard Gates Run First", spec.subtitle, b);
}
function fit(spec: Spec) {
  const score = Math.max(0, Math.min(100, parseFloat(spec.score || '') || 0));
  const rows = pairs(spec.data).slice(0, 5);
  const r = 128, circ = 2 * Math.PI * r, dash = (score / 100) * circ;
  let b = `<circle cx="270" cy="360" r="${r}" fill="none" stroke="${C.line}" stroke-width="34"/>`
    + `<circle cx="270" cy="360" r="${r}" fill="none" stroke="${score >= 80 ? C.sage : score >= 65 ? C.gold : C.fire}" stroke-width="34" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 270 360)"/>`
    + T(270, 382, String(Math.round(score)), 84, C.cream, "bold", "middle")
    + T(270, 432, "Fit Score", 25, C.muted, "normal", "middle");
  rows.forEach((row, i) => {
    const y = 215 + i * 72, v = parseFloat(row[1]) || 0;
    b += T(500, y + 28, row[0], 25, C.cream);
    b += `<rect x="500" y="${y + 38}" width="560" height="20" rx="10" fill="${C.line}"/><rect x="500" y="${y + 38}" width="${Math.min(560, v * 5.6)}" height="20" rx="10" fill="${C.sage}"/>`;
    b += T(1080, y + 28, row[1], 25, C.gold, "bold", "end");
  });
  return frame(spec.title || "Fit Score Breakdown", spec.subtitle, b);
}
function compare(spec: Spec) {
  const oldRows = items(spec.old).slice(0, 5), newRows = items(spec.new).slice(0, 5);
  let b = `<rect x="56" y="160" width="520" height="390" rx="20" fill="#2a2018"/><rect x="624" y="160" width="520" height="390" rx="20" fill="${C.deep}" stroke="${C.sage2}" stroke-width="3"/>`;
  b += T(316, 222, "OLD WAY", 30, C.fire, "bold", "middle") + T(884, 222, "HUNT WAY", 30, C.sage, "bold", "middle");
  oldRows.forEach((r, i) => { b += T(96, 292 + i * 56, "✕", 27, C.fire, "bold") + T(136, 292 + i * 56, r.slice(0, 34), 24, "#e8d9c8"); });
  newRows.forEach((r, i) => { b += T(664, 292 + i * 56, "✓", 27, C.sage, "bold") + T(704, 292 + i * 56, r.slice(0, 34), 24, C.cream); });
  return frame(spec.title || "Old Way Vs Hunt Way", spec.subtitle, b);
}
function share(spec: Spec) {
  let b = `<circle cx="1020" cy="150" r="210" fill="${C.sage2}" opacity="0.35"/><circle cx="1020" cy="150" r="120" fill="none" stroke="${C.gold}" stroke-width="4" opacity="0.7"/>`;
  b += T(1020, 168, "🧭", 72, C.cream, "normal", "middle");
  wrap(spec.data || spec.title, 30).forEach((l, i) => { b += T(70, 250 + i * 68, l, 56, C.cream, "bold"); });
  if (spec.subtitle) b += T(70, 500, spec.subtitle.slice(0, 64), 27, C.muted);
  b += `<rect x="70" y="530" width="150" height="8" fill="${C.clay}"/>`;
  return frame("JobHunter07", "", b);
}
function hero(spec: Spec) {
  let b = `<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f4a3c"/><stop offset="0.65" stop-color="#1e3a2c"/><stop offset="1" stop-color="#7a3c14"/></linearGradient></defs>`
    + `<rect width="1200" height="630" fill="url(#hg)"/>`
    + `<polygon points="0,630 340,300 560,470 820,240 1200,520 1200,630" fill="#142a1f" opacity="0.75"/>`
    // Node-graph motif reused from scripts/build-unique-images.mjs "graph"
    // (approved Patterns In Real Systems hero, Brian 2026-12-20).
    + `<g stroke="#f7f1e3" stroke-width="10" opacity="0.85"><line x1="950" y1="300" x2="800" y2="150"/><line x1="950" y1="300" x2="1100" y2="140"/><line x1="950" y1="300" x2="810" y2="460"/><line x1="950" y1="300" x2="1090" y2="450"/><line x1="800" y1="150" x2="1100" y2="140"/><line x1="810" y1="460" x2="1090" y2="450"/></g>`
    + `<circle cx="950" cy="300" r="54" fill="#e9b44c"/><circle cx="800" cy="150" r="42" fill="#e86a2c"/><circle cx="1100" cy="140" r="42" fill="#f7f1e3"/><circle cx="810" cy="460" r="42" fill="#f7f1e3"/><circle cx="1090" cy="450" r="42" fill="#e86a2c"/>`;
  wrap(spec.data || spec.title, 26).forEach((l, i) => { b += T(70, 210 + i * 76, l, 64, C.cream, "bold"); });
  if (spec.subtitle) b += T(70, 500, spec.subtitle.slice(0, 66), 28, "#e9f2ea");
  b += T(70, 580, "JobHunter07 · One-and-Done Matching", 22, C.muted);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" role="img" aria-label="${esc(spec.title)}">${b}</svg>`;
}
export function renderInfographic(spec: Spec = {}) {
  const type: string = spec.type && INFOGRAPHIC_TYPES.includes(spec.type) ? spec.type : "bars";
  return ({ bars, timeline, gates, fit, compare, share, hero } as Record<string, (s: Spec) => string>)[type](spec);
}
export function validateInfographic(spec: Spec = {}) {
  const errors: string[] = [];
  if (!INFOGRAPHIC_TYPES.includes(spec.type || '')) errors.push(`unknown infographic type "${spec.type}"`);
  if (!String(spec.title || "").trim()) errors.push("infographic needs a title");
  if (spec.type === "compare") { if (!items(spec.old).length || !items(spec.new).length) errors.push("compare needs old and new rows"); }
  else if (spec.type === "fit") { if (!(parseFloat(spec.score || '') >= 0)) errors.push("fit needs a numeric score"); }
  else if (!String(spec.data || "").trim()) errors.push(`${spec.type} needs data`);
  return errors;
}
