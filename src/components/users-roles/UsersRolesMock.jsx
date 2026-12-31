import React, { useMemo, useState } from "react";
import {
  ROLES, PERMISSIONS, ROLE_PERMISSIONS, USERS, AUDIT_LOG,
  roleLabel, filterUsers, diffRoles, allowsFor, validateChange,
  applyChange, isLastOwner,
} from "./usersRolesMock.js";
import "./users-roles-mock.css";

/* Admin > Users & Roles (Brian, Dec 31 2026: ship it, real not a
   design preview). Single Master–Detail layout, full width — every
   pixel, no right rail, no layout switcher. The right rail lives
   ONLY on the Dashboard / Admin Portal home; every other view is
   full-width with no rail. Left nav stays, expanded by default.
   Confirm + required reason, last-Owner guardrail, permissions
   matrix, audit log. Enforcement is server-side (D1-enforced RBAC;
   Supabase hook staged). */

function Chips({ roles, users, user }) {
  if (!roles.length) return <span className="urm-chip urm-chip-none">No Access</span>;
  return (
    <span className="urm-chips">
      {roles.map((r) => (
        <span key={r} className={"urm-chip urm-chip-" + r}>{roleLabel(r)}</span>
      ))}
      {user && users && isLastOwner(users, user) &&
        <span className="urm-badge">Only Owner</span>}
      {user && user.you && <span className="urm-badge">You</span>}
    </span>
  );
}

export default function UsersRoles({ initialTab = "people", initialState = "normal", initialSelected = "u2" } = {}) {
  const [tab, setTab] = useState(initialTab);
  const [users, setUsers] = useState(USERS);
  const [audit, setAudit] = useState(AUDIT_LOG);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(initialSelected);
  const [staged, setStaged] = useState(null);
  const [reason, setReason] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [state, setState] = useState(initialState); // normal|empty|loading|error
  const [notice, setNotice] = useState("");

  const selected = users.find((u) => u.id === selectedId) || users[0];
  const shown = useMemo(
    () => (state === "empty" ? [] : filterUsers(users, search, roleFilter)),
    [users, search, roleFilter, state]);
  const editingRoles = staged || selected.roles;
  const diff = diffRoles(selected.roles, editingRoles);
  const dirty = diff.added.length + diff.removed.length > 0;
  const error = validateChange(users, selected, editingRoles, reason);
  const lastOwner = isLastOwner(users, selected);

  const pick = (id) => { setSelectedId(id); setStaged(null); setReason(""); setConfirming(false); };
  const toggleRole = (role) => {
    const cur = staged || selected.roles;
    setStaged(cur.includes(role) ? cur.filter((r) => r !== role) : [...cur, role]);
  };
  const cancel = () => { setStaged(null); setReason(""); setConfirming(false); };
  const confirmSave = () => {
    setUsers(applyChange(users, selected.id, editingRoles));
    setAudit([{
      when: "Just now", who: "Brian Davis", user: selected.name,
      change: [...diff.added.map((r) => roleLabel(r) + " added"),
               ...diff.removed.map((r) => roleLabel(r) + " removed")].join(", "),
      reason,
    }, ...audit]);
    setNotice("Roles saved for " + selected.name + ".");
    cancel();
  };

  const editor = (
    <div className="urm-editor">
      <h3>{selected.name}</h3>
      <p className="urm-meta">{selected.email} · {selected.status} · Last Sign-In: {selected.lastSignIn}</p>
      <Chips roles={selected.roles} users={users} user={selected} />
      {dirty && <span className="urm-badge urm-badge-unsaved">Unsaved Changes</span>}
      <h4>Roles</h4>
      <div className="urm-toggles">
        {ROLES.map((r) => {
          const locked = r.id === "owner" && lastOwner;
          return (
            <label key={r.id} className={"urm-toggle" + (locked ? " is-locked" : "")}>
              <input type="checkbox" checked={editingRoles.includes(r.id)}
                disabled={locked} onChange={() => toggleRole(r.id)} />
              <span><strong>{r.label}</strong>{locked ? " 🔒" : ""}
                <small>{r.blurb}</small></span>
            </label>
          );
        })}
        {lastOwner && <p className="urm-guard">This is the only Owner. Add another Owner before removing this role.</p>}
      </div>
      <h4>What This Allows</h4>
      <p className="urm-allows">{allowsFor(editingRoles).join(", ") || "No Admin access."}</p>
      {!confirming ? (
        <>
          <label className="urm-reason">Reason (Required)
            <input value={reason} onChange={(e) => setReason(e.target.value)}
              placeholder="Why is this changing? It goes in the audit log." />
          </label>
          {dirty && error && <p className="urm-hint">{error}</p>}
          <div className="urm-actions">
            <button className="urm-btn urm-btn-ghost" onClick={cancel}>Cancel</button>
            <button className="urm-btn urm-btn-primary" disabled={!!error}
              onClick={() => setConfirming(true)}>Save Roles</button>
          </div>
        </>
      ) : (
        <div className="urm-confirm" role="dialog" aria-label="Confirm role change">
          <h4>Confirm The Change</h4>
          <p>Adding: <Chips roles={diff.added} /> Removing: <Chips roles={diff.removed} /></p>
          {editingRoles.length === 0 &&
            <p className="urm-warn">{selected.name} will lose all Admin access.</p>}
          <p className="urm-meta">Reason: {reason}</p>
          <div className="urm-actions">
            <button className="urm-btn urm-btn-ghost" onClick={() => setConfirming(false)}>Go Back</button>
            <button className="urm-btn urm-btn-primary" onClick={confirmSave}>
              {editingRoles.length === 0 ? "Confirm — Remove All Access" : "Confirm Save"}
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const toolbar = (
    <div className="urm-toolbar">
      <input aria-label="Search name or email" placeholder="Search Name Or Email"
        value={search} onChange={(e) => setSearch(e.target.value)} />
      <select aria-label="Filter by role" value={roleFilter}
        onChange={(e) => setRoleFilter(e.target.value)}>
        <option value="all">All Roles</option>
        {ROLES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
        <option value="none">No Access</option>
      </select>
      {(search || roleFilter !== "all") &&
        <button className="urm-link" onClick={() => { setSearch(""); setRoleFilter("all"); }}>
          Clear Filters</button>}
    </div>
  );

  const userRow = (u) => (
    <button key={u.id} className={"urm-row" + (u.id === selectedId ? " is-selected" : "")}
      onClick={() => pick(u.id)}>
      <span className="urm-avatar">{u.name[0]}</span>
      <span className="urm-row-main"><strong>{u.name}</strong><small>{u.email}</small></span>
      <Chips roles={u.roles} users={users} user={u} />
    </button>
  );

  const emptyNote = (
    <div className="urm-empty">
      {state === "empty"
        ? "No users yet. Users appear here after their first sign-in."
        : <>No users match that search.{" "}
            <button className="urm-link" onClick={() => { setSearch(""); setRoleFilter("all"); }}>
              Clear Filters</button></>}
    </div>
  );

  let people;
  if (state === "loading") {
    people = <div className="urm-card"><h3>Loading Users</h3>
      <div className="urm-skeleton" /><div className="urm-skeleton" /><div className="urm-skeleton" /></div>;
  } else {
    people = (
      <div className="urm-split">
        <div className="urm-card urm-master">{toolbar}
          {shown.length ? shown.map(userRow) : emptyNote}
          <p className="urm-meta">Showing {shown.length} Of {users.length} Users</p></div>
        <div className="urm-card urm-detail">{editor}</div>
      </div>);
  }

  return (
    <section className="urm">
      <div className="urm-tabs" role="tablist" aria-label="Users and roles sections">
        {[["people", "People"], ["permissions", "Permissions"], ["audit", "Audit Log"]]
          .map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id}
              className={tab === id ? "is-active" : ""} onClick={() => setTab(id)}>{label}</button>
          ))}
      </div>
      {notice && <p className="urm-notice">{notice}</p>}
      {state === "error" && (
        <div className="urm-error">Users could not be loaded.{" "}
          <button className="urm-btn urm-btn-ghost" onClick={() => setState("normal")}>
            Retry</button></div>
      )}
      {tab === "people" && people}
      {tab === "permissions" && (
        <div className="urm-card urm-tablewrap">
          <table className="urm-table"><thead><tr><th>Permission</th>
            {ROLES.map((r) => <th key={r.id}>{r.label}</th>)}</tr></thead>
            <tbody>{PERMISSIONS.map((p) => (
              <tr key={p}><td>{p}</td>
                {ROLES.map((r) => (
                  <td key={r.id} title={p + " — " + r.label}>
                    {ROLE_PERMISSIONS[r.id].includes(p) ? "✓" : "—"}</td>))}
              </tr>))}</tbody></table>
        </div>
      )}
      {tab === "audit" && (
        <div className="urm-card urm-tablewrap">
          <table className="urm-table"><thead><tr>
            <th>When</th><th>Who</th><th>User Changed</th><th>Change</th><th>Reason</th>
          </tr></thead><tbody>
            {audit.map((a, i) => (
              <tr key={i}><td>{a.when}</td><td>{a.who}</td><td>{a.user}</td>
                <td>{a.change}</td><td>{a.reason}</td></tr>))}
          </tbody></table>
        </div>
      )}
    </section>
  );
}
