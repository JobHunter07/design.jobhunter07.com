import React, { useMemo, useState } from "react";
import {
  ROLES, PERMISSIONS, ROLE_PERMISSIONS, SAMPLE_USERS, SAMPLE_AUDIT,
  roleLabel, filterUsers, diffRoles, allowsFor, validateChange,
  applyChange, isLastOwner, ownerCount,
} from "./usersRolesMock.js";
import "./users-roles-mock.css";

/* Design mock for Admin > Users & Roles (RBAC). Sample people only;
   every change stays in local state. Six layout options from
   plans role-based-access-management/options.md, switchable so Brian
   can compare on the preview URL before approving one. */

const OPTIONS = [
  "1 · Master–Detail", "2 · Step Flow", "3 · Role Board",
  "4 · Table + Slide-Over", "5 · Summary Cards", "6 · Grouped Rows",
];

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

export default function UsersRolesMock({ initialOption = 0, initialTab = "people", initialState = "normal", initialSelected = "u2" } = {}) {
  const [option, setOption] = useState(initialOption);
  const [tab, setTab] = useState(initialTab);
  const [users, setUsers] = useState(SAMPLE_USERS);
  const [audit, setAudit] = useState(SAMPLE_AUDIT);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(initialSelected);
  const [staged, setStaged] = useState(null); // roles array while editing
  const [reason, setReason] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [step, setStep] = useState(1);
  const [demoState, setDemoState] = useState(initialState); // normal|empty|loading|error
  const [notice, setNotice] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const selected = users.find((u) => u.id === selectedId) || users[0];
  const shown = useMemo(
    () => (demoState === "empty" ? [] : filterUsers(users, search, roleFilter)),
    [users, search, roleFilter, demoState]);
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
  const cancel = () => { setStaged(null); setReason(""); setConfirming(false); setStep(1); };
  const confirmSave = () => {
    setUsers(applyChange(users, selected.id, editingRoles));
    setAudit([{
      when: "Just now (sample)", who: "Sam Example", user: selected.name,
      change: [...diff.added.map((r) => roleLabel(r) + " added"),
               ...diff.removed.map((r) => roleLabel(r) + " removed")].join(", "),
      reason,
    }, ...audit]);
    setNotice("Saved for " + selected.name + " (sample only — nothing left this page).");
    cancel();
  };

  const roleToggles = (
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
  );

  const editor = (
    <div className="urm-editor">
      <h3>{selected.name}</h3>
      <p className="urm-meta">{selected.email} · {selected.status} · Last Sign-In: {selected.lastSignIn}</p>
      <Chips roles={selected.roles} users={users} user={selected} />
      {dirty && <span className="urm-badge urm-badge-unsaved">Unsaved Changes</span>}
      <h4>Roles</h4>
      {roleToggles}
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
      {demoState === "empty"
        ? "No users yet. Users appear here after their first sign-in."
        : <>No users match that search.{" "}
            <button className="urm-link" onClick={() => { setSearch(""); setRoleFilter("all"); }}>
              Clear Filters</button></>}
    </div>
  );

  let people = null;
  if (demoState === "loading") {
    people = <div className="urm-card"><h3>Loading Users</h3>
      <div className="urm-skeleton" /><div className="urm-skeleton" /><div className="urm-skeleton" /></div>;
  } else if (option === 0) {
    people = (
      <div className="urm-split">
        <div className="urm-card">{toolbar}
          {shown.length ? shown.map(userRow) : emptyNote}
          <p className="urm-meta">Showing {shown.length} Of {users.length} Users (sample)</p></div>
        <div className="urm-card">{editor}</div>
      </div>);
  } else if (option === 1) {
    people = (
      <div className="urm-card urm-narrow">
        <p className="urm-meta">Step {step} Of 3 — {["Pick A Person", "Choose Roles", "Confirm The Change"][step - 1]}</p>
        <div className="urm-progress"><span style={{ width: (step / 3) * 100 + "%" }} /></div>
        {step === 1 && <>{toolbar}{shown.length ? shown.map((u) => (
          <button key={u.id} className="urm-row" onClick={() => { pick(u.id); setStep(2); }}>
            <span className="urm-avatar">{u.name[0]}</span>
            <span className="urm-row-main"><strong>{u.name}</strong><small>{u.email}</small></span>
            <Chips roles={u.roles} users={users} user={u} /><span>›</span></button>)) : emptyNote}</>}
        {step === 2 && <><h3>Choose Roles For {selected.name}</h3>{roleToggles}
          {!dirty && <p className="urm-hint">No changes yet. Pick a role to continue.</p>}
          <div className="urm-actions">
            <button className="urm-btn urm-btn-ghost" onClick={() => setStep(1)}>Back</button>
            <button className="urm-btn urm-btn-primary" disabled={!dirty}
              onClick={() => setStep(3)}>Continue</button></div></>}
        {step === 3 && <>{editor}
          <button className="urm-link" onClick={() => setStep(2)}>Back To Roles</button></>}
      </div>);
  } else if (option === 2) {
    people = (<>
      {toolbar}
      <div className="urm-board">
        {ROLES.map((r) => {
          const inRole = shown.filter((u) => u.roles.includes(r.id));
          return (
            <div key={r.id} className="urm-card urm-column">
              <h3>{r.label} <span className="urm-meta">{inRole.length}</span></h3>
              <p className="urm-meta">{r.blurb}</p>
              {inRole.length ? inRole.map((u) => (
                <button key={u.id} className="urm-chipbtn" onClick={() => pick(u.id)}>
                  {u.name}{u.roles.length > 1 ? " •" : ""}</button>))
                : <p className="urm-empty">No one has this role yet.</p>}
              <button className="urm-btn urm-btn-ghost" onClick={() => pick(shown[0]?.id || "u4")}>
                + Add</button>
            </div>);
        })}
      </div>
      <div className="urm-card"><h3>No Access</h3>
        {shown.filter((u) => !u.roles.length).map(userRow) || emptyNote}</div>
      <div className="urm-card">{editor}</div>
    </>);
  } else if (option === 3) {
    people = (<>
      {toolbar}
      <div className="urm-card urm-tablewrap">
        <table className="urm-table"><thead><tr>
          <th>User</th><th>Roles</th><th>Status</th><th>Last Sign-In</th></tr></thead>
          <tbody>{shown.map((u) => (
            <tr key={u.id} onClick={() => pick(u.id)}
              className={u.id === selectedId ? "is-selected" : ""}>
              <td><strong>{u.name}</strong><br /><small>{u.email}</small></td>
              <td><Chips roles={u.roles} users={users} user={u} /></td>
              <td>{u.status}</td><td>{u.lastSignIn}</td></tr>))}
          </tbody></table>
        {!shown.length && emptyNote}
        <p className="urm-meta">Showing {shown.length} Of {users.length} Users (sample)</p>
      </div>
      <aside className="urm-slideover">{editor}</aside>
    </>);
  } else if (option === 4) {
    people = (<>
      <div className="urm-stats">
        {ROLES.map((r) => (
          <button key={r.id}
            className={"urm-card urm-stat" + (roleFilter === r.id ? " is-active" : "")}
            onClick={() => setRoleFilter(roleFilter === r.id ? "all" : r.id)}>
            <span>{r.label}s</span>
            <strong>{users.filter((u) => u.roles.includes(r.id)).length}</strong>
          </button>))}
      </div>
      {toolbar}
      <div className="urm-grid">
        {shown.length ? shown.map((u) => (
          <div key={u.id} className="urm-card">
            <span className="urm-avatar">{u.name[0]}</span>
            <h3>{u.name}</h3><p className="urm-meta">{u.email}</p>
            <Chips roles={u.roles} users={users} user={u} />
            <p className="urm-meta">{u.status} · Seen {u.lastSignIn}</p>
            <button className="urm-btn urm-btn-primary" onClick={() => pick(u.id)}>
              Manage Roles</button>
          </div>)) : emptyNote}
      </div>
      <div className="urm-card">{editor}</div>
    </>);
  } else {
    const groups = [
      ["Owners", shown.filter((u) => u.roles.includes("owner"))],
      ["Admins", shown.filter((u) => !u.roles.includes("owner") && u.roles.includes("admin"))],
      ["Everyone Else", shown.filter((u) => !u.roles.includes("owner") && !u.roles.includes("admin"))],
    ];
    people = (<>
      {toolbar}
      {groups.map(([label, list]) => (
        <div key={label}><h3 className="urm-grouphead">{label}
          {label === "Owners" && ownerCount(users) === 1 &&
            <span className="urm-badge">Only Owner</span>}</h3>
          <div className="urm-card">
            {list.length ? list.map((u) => (
              <div key={u.id}>
                <div className="urm-row urm-row-static">
                  <span className="urm-row-main"><strong>{u.name}</strong>
                    <small>{u.email} · {u.status} · Last sign-in {u.lastSignIn}</small></span>
                  <Chips roles={u.roles} users={users} user={u} />
                  <button className="urm-btn urm-btn-ghost"
                    onClick={() => { pick(u.id); setExpandedId(expandedId === u.id ? null : u.id); }}>
                    {expandedId === u.id ? "Close" : "Edit"}</button>
                </div>
                {expandedId === u.id && editor}
              </div>)) : <p className="urm-empty">No users match that search.</p>}
          </div>
        </div>))}
    </>);
  }

  return (
    <section className="urm">
      <div className="urm-banner">
        Design Preview — sample people only. Changes stay on this page;
        nothing is saved and no access changes.
      </div>
      <div className="urm-switcher" role="tablist" aria-label="Layout options">
        {OPTIONS.map((label, i) => (
          <button key={label} role="tab" aria-selected={option === i}
            className={option === i ? "is-active" : ""}
            onClick={() => { setOption(i); setStep(1); }}>{label}</button>
        ))}
      </div>
      <div className="urm-tabs" role="tablist" aria-label="Users and roles sections">
        {[["people", "People"], ["permissions", "Permissions"], ["audit", "Audit Log"]]
          .map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id}
              className={tab === id ? "is-active" : ""} onClick={() => setTab(id)}>{label}</button>
          ))}
        <span className="urm-demo">Demo state:
          {["normal", "empty", "loading", "error"].map((s) => (
            <button key={s} className={demoState === s ? "is-active" : ""}
              onClick={() => setDemoState(s)}>{s}</button>))}
        </span>
      </div>
      {notice && <p className="urm-notice">{notice}</p>}
      {demoState === "error" && (
        <div className="urm-error">Users could not be loaded.{" "}
          <button className="urm-btn urm-btn-ghost" onClick={() => setDemoState("normal")}>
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
