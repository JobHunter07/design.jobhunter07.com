// Users & Roles — role catalog, people, audit log, and pure guardrail
// logic for Admin > Users & Roles. Enforcement lives server-side
// (D1-enforced RBAC; Supabase hook staged — see plans
// role-based-access-management). Pure logic lives here so unit tests
// can cover the guardrails.
export const ROLES = [
  { id: "owner", label: "Owner", blurb: "Full access, including managing Owners." },
  { id: "admin", label: "Admin", blurb: "Manage users, config, and members." },
  { id: "support", label: "Support", blurb: "Work support tickets and replies." },
  { id: "moderator", label: "Moderator", blurb: "Moderate content and community surfaces." },
  { id: "auditor", label: "Auditor", blurb: "Read-only dashboards, stats, and audit log." },
];
export const PERMISSIONS = [
  "Manage Users", "Assign Roles", "View Members", "Edit Config",
  "Manage Support Tickets", "Moderate Content", "View Audit Log",
  "View Business Stats",
];
export const ROLE_PERMISSIONS = {
  owner: PERMISSIONS,
  admin: ["Manage Users", "View Members", "Edit Config", "Manage Support Tickets", "Moderate Content", "View Audit Log", "View Business Stats"],
  support: ["View Members", "Manage Support Tickets"],
  moderator: ["View Members", "Moderate Content"],
  auditor: ["View Members", "View Audit Log", "View Business Stats"],
};
export const USERS = [
  { id: "u1", name: "Brian Davis", email: "kbdavis0007@gmail.com", roles: ["owner"], status: "Active", lastSignIn: "Dec 31, 2026", you: true },
  { id: "u2", name: "Maya Chen", email: "maya.chen@jobhunter07.com", roles: ["admin", "support"], status: "Active", lastSignIn: "Dec 30, 2026" },
  { id: "u3", name: "Jordan Ellis", email: "jordan.ellis@jobhunter07.com", roles: ["auditor"], status: "Invited", lastSignIn: "Never" },
  { id: "u4", name: "Priya Nair", email: "priya.nair@jobhunter07.com", roles: [], status: "Active", lastSignIn: "Dec 28, 2026" },
  { id: "u5", name: "Marcus Webb", email: "marcus.webb@jobhunter07.com", roles: ["support", "moderator"], status: "Active", lastSignIn: "Dec 31, 2026" },
  { id: "u6", name: "Elena Torres", email: "elena.torres@jobhunter07.com", roles: ["moderator"], status: "Active", lastSignIn: "Dec 29, 2026" },
];
export const AUDIT_LOG = [
  { when: "Dec 30, 2026, 6:42 PM", who: "Brian Davis", user: "Maya Chen", change: "Admin added", reason: "Covering support rota" },
  { when: "Dec 29, 2026, 11:15 AM", who: "Brian Davis", user: "Jordan Ellis", change: "Auditor added", reason: "Quarterly review" },
];
export const roleLabel = (id) => (ROLES.find((r) => r.id === id) || {}).label || id;
export const ownerCount = (users) => users.filter((u) => u.roles.includes("owner")).length;
export const isLastOwner = (users, user) =>
  user.roles.includes("owner") && ownerCount(users) === 1;
export function filterUsers(users, search, roleFilter) {
  const q = String(search || "").trim().toLowerCase();
  return users.filter((u) =>
    (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) &&
    (!roleFilter || roleFilter === "all" ||
      (roleFilter === "none" ? u.roles.length === 0 : u.roles.includes(roleFilter))));
}
export function diffRoles(before, after) {
  return {
    added: after.filter((r) => !before.includes(r)),
    removed: before.filter((r) => !after.includes(r)),
    kept: after.filter((r) => before.includes(r)),
  };
}
export function allowsFor(roles) {
  const set = new Set();
  roles.forEach((r) => (ROLE_PERMISSIONS[r] || []).forEach((p) => set.add(p)));
  return PERMISSIONS.filter((p) => set.has(p));
}
// Returns an error string, or "" when the change may proceed.
export function validateChange(users, user, nextRoles, reason) {
  if (isLastOwner(users, user) && !nextRoles.includes("owner"))
    return "This is the only Owner. Add another Owner before removing this role.";
  const d = diffRoles(user.roles, nextRoles);
  if (!d.added.length && !d.removed.length) return "No changes yet. Pick a role to continue.";
  if (!String(reason || "").trim()) return "A reason is required. It goes in the audit log.";
  return "";
}
export function applyChange(users, userId, nextRoles) {
  return users.map((u) => (u.id === userId ? { ...u, roles: [...nextRoles] } : u));
}
