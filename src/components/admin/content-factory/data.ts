/**
 * Content Factory example data for Storybook.
 * Shape mirrors the live Admin board (admin-react App.jsx ContentFactory:
 * FACTORY_LANES, FACTORY_WORKERS, board items {slug,title,category,stage,
 * score,keyword,lockBy,lastWorker,updatedAt,url}).
 * Counts/titles for the parked three are the real board state checked
 * 2026-12-19 evening (21 published, 1 drafted, 4 idea, 3 parked);
 * everything else is labelled example data. No live fetch in Storybook.
 */

export type FactoryStage =
  | "idea" | "researched" | "drafted" | "edited"
  | "seo-ready" | "gate-passed" | "published" | "parked";

export interface FactoryItem {
  slug: string;
  title: string;
  category: string;
  stage: FactoryStage;
  score?: number | null;
  keyword?: string;
  crew?: "Muse" | "Cloudflare" | "";
  working?: boolean;
  updated: string;
  loops?: number;
  /** Parked-review v4: defect-parked vs held by Brian are different states. */
  holdKind?: "parked" | "held";
  holdReason?: string;
}

export const FACTORY_LANES: { stage: FactoryStage; label: string; light: string; sub: string }[] = [
  { stage: "idea", label: "Idea", light: "#ffb340", sub: "Researcher mines" },
  { stage: "researched", label: "Researched", light: "#ffd166", sub: "Never-repeat cleared" },
  { stage: "drafted", label: "Drafted", light: "#ff7a1a", sub: "Writer drafted it" },
  { stage: "edited", label: "Edited", light: "#4da3ff", sub: "Editor passed it" },
  { stage: "seo-ready", label: "SEO Ready", light: "#2dd4bf", sub: "Titles + links tuned" },
  { stage: "gate-passed", label: "Gate Passed", light: "#3dff7c", sub: "80+ · awaiting train" },
  { stage: "published", label: "Published", light: "#2fe673", sub: "Live on the blog" },
  { stage: "parked", label: "Parked", light: "#8b98a8", sub: "Brian decides" },
];

export const FACTORY_WORKERS = [
  { id: "researcher", name: "Researcher", job: "Finds topics readers actually ask about", sub: "New Topic Ideas", count: 4, active: true },
  { id: "writer", name: "Writer", job: "Drafts the full post, never publishes", sub: "Create Content", count: 1, active: true },
  { id: "editor", name: "Editor", job: "Accuracy, structure, voice, one next step", sub: "Polish & Perfect", count: 0, active: false },
  { id: "seo", name: "SEO", job: "Titles, links, FAQ, search intent", sub: "SEO & Keywords", count: 0, active: false },
  { id: "approver", name: "Approver", job: "Quality gate: score 80+ or back it goes", sub: "Gate: 80+ Or Back", count: 0, active: false },
  { id: "publisher", name: "Publisher", job: "Releases one post per slot, no more", sub: "Go Live", count: 21, active: false },
  { id: "post-editor", name: "Post Editor", job: "Refreshes live posts as they age", sub: "Refresh Live Posts", count: 0, active: false },
  { id: "follow-upper", name: "Follow-Upper", job: "Watches results, mines reader questions", sub: "Mine Reader Questions", count: 0, active: false },
  { id: "lessons", name: "Lessons Learned", job: "What worked, what did not, queue changes", sub: "Learn & Requeue", count: 0, active: false },
] as const;

export const PARKED_THREE: FactoryItem[] = [
  {
    slug: "hard-gates-vs-wish-lists",
    title: "Hard Gates Vs Wish Lists: Hiring Criteria That Work",
    category: "Hiring, Fixed", stage: "parked", score: 82,
    keyword: "hiring criteria", crew: "Muse", updated: "2h ago", loops: 3,
    holdKind: "parked",
    holdReason: "Parked — defects · loop 3 of 3",
  },
  {
    slug: "broken-hiring-process",
    title: "Broken Hiring Process",
    category: "Hiring, Fixed", stage: "parked", score: 44,
    keyword: "broken hiring process", crew: "Cloudflare", updated: "5h ago", loops: 3,
    holdKind: "parked",
    holdReason: "Parked — defects · loop 3 of 3",
  },
  {
    slug: "worst-time-to-update-your-skills",
    title: "The Worst Time To Update Your Skills",
    category: "For Seekers", stage: "parked", score: null,
    keyword: "update your skills", crew: "", updated: "1d ago",
    holdKind: "held",
    holdReason: "Held By Brian — waiting on your release",
  },
];

export const BOARD_ITEMS: FactoryItem[] = [
  { slug: "idea-1", title: "Example: The 48-Hour Reply Clock", category: "Hiring, Fixed", stage: "idea", keyword: "recruiter reply time", crew: "Muse", updated: "12m ago" },
  { slug: "idea-2", title: "Example: Salary Bands In Every Posting", category: "For Talent Hunters", stage: "idea", keyword: "salary transparency", crew: "Cloudflare", updated: "40m ago" },
  { slug: "idea-3", title: "Example: One Interview, Whole Process Up Front", category: "Hiring, Fixed", stage: "idea", keyword: "interview process", crew: "", updated: "1h ago" },
  { slug: "idea-4", title: "Example: Always Hunting While Employed", category: "For Seekers", stage: "idea", keyword: "always hunting", crew: "Muse", working: true, updated: "just now" },
  { slug: "draft-1", title: "Example: Groundhog Day Hiring, Part 4", category: "Building JobHunter07", stage: "drafted", score: 71, keyword: "groundhog day hiring", crew: "Muse", working: true, updated: "8m ago" },
  { slug: "pub-1", title: "Example Published: One-And-Done Matching Explained", category: "Hiring, Fixed", stage: "published", score: 95, keyword: "one-and-done matching", crew: "Muse", updated: "3h ago" },
  { slug: "pub-2", title: "Example Published: Building In Public, Day 2", category: "Building JobHunter07", stage: "published", score: 88, keyword: "building in public", crew: "Cloudflare", updated: "6h ago" },
  ...PARKED_THREE,
];

export const BOARD_COUNTS: Record<FactoryStage, number> = {
  idea: 4, researched: 0, drafted: 1, edited: 0,
  "seo-ready": 0, "gate-passed": 0, published: 21, parked: 3,
};

export interface HoldNote {
  n: number;
  severity: "blocks-publish" | "defect" | "held";
  title: string;
  detail: string;
  anchor?: string;
}

export const HIRING_CRITERIA_NOTES: HoldNote[] = [
  { n: 1, severity: "blocks-publish", title: "Missing hero image — blocks publish", detail: "No heroImage in frontmatter. Publish Now refuses until a hero exists; the refusal lists this reason.", anchor: "hero position" },
  { n: 2, severity: "blocks-publish", title: "Missing figure file — blocks publish", detail: "/images/infographics/hiring-criteria.png does not exist on disk (verified 2026-12-19). Shown in place, never a broken-image icon.", anchor: "figure position" },
  { n: 3, severity: "defect", title: "Gate examples contradict canon", detail: "Draft cites 5-years / degree / certification gates. Canon gates: Pay, Remote, Contract Shape, Work Authorization, Availability.", anchor: "five years of experience" },
  { n: 4, severity: "defect", title: "Cannibalizes the One-And-Done explainer", detail: "Overlaps the pillar explainer; needs a distinct angle or a merge decision from Brian.", anchor: "one-and-done" },
  { n: 5, severity: "defect", title: "Visuals dumped at the end", detail: "First visual after 1,116 words. Blog rule: a visual every ~250–400 words, unique per post.", anchor: "visual placement" },
  { n: 6, severity: "defect", title: "Template voice + one-line FAQ", detail: "Generic headings and one-line FAQ fragments. FAQ lives in frontmatter and renders at the end, as live.", anchor: "FAQ" },
];

export const HELD_NOTES: HoldNote[] = [
  { n: 1, severity: "held", title: "Held By Brian — not a defect", detail: "Held until Skill Training + Leveling is live (now live in Hunt). Release is Brian's call; every claim gets re-verified against the shipped v1 first." },
  { n: 2, severity: "blocks-publish", title: "Missing hero image — blocks publish", detail: "No heroImage in frontmatter, same as the other two parked posts." },
];

export const HISTORY_ROWS = [
  { when: "Dec 19, 9:36 PM", who: "Brian", what: "Mock v4 corrections: equal one-line segmented tabs; entire post preview, nothing truncated." },
  { when: "Dec 19, evening", who: "Approver", what: "Gate-pass at 82 reversed before the Publisher sweep — score alone never auto-releases a parked post." },
  { when: "Dec 19, evening", who: "Editor", what: "Loop 3 rejection: gate examples contradict canon, visuals dumped at end, missing figure + hero." },
  { when: "Dec 18", who: "Writer", what: "Draft v3 saved (1,476 words, 7 sections). Draft banner on; not live." },
  { when: "Dec 18", who: "Researcher", what: "Topic cleared never-repeat check; keyword “hiring criteria”." },
];

export const CONSOLE_LINES = [
  { ts: "9:41:02 PM", crew: "MUSE", event: "claim", detail: "Editor claimed “Groundhog Day Hiring, Part 4” (lock held)" },
  { ts: "9:41:18 PM", crew: "MUSE", event: "thinking", detail: "Checking headings against canon gates before voice pass…" },
  { ts: "9:42:03 PM", crew: "CF", event: "draft", detail: "Writer draft saved, 1,210 words, awaiting Editor" },
  { ts: "9:43:37 PM", crew: "MUSE", event: "gate", detail: "Approver scored 71 — below 80, sent back with notes" },
  { ts: "9:44:10 PM", crew: "CF", event: "budget", detail: "Neuron guard at 38% of daily cap; crew continues" },
  { ts: "9:45:55 PM", crew: "MUSE", event: "parked", detail: "Loop 3 reached — parked for Brian, no auto-release" },
];
