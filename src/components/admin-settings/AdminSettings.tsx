import React, { useState } from 'react';

/* Admin > Settings mock (Brian, Dec 24 2026).
   One settings file per site part (settings/post.jsonc, ...) with a
   schema.json beside each file carrying the metadata this UI renders
   from: groups, labels, help, widget, secret and Brian-only flags.
   The form is schema-driven — no per-file hand-built forms. Files and
   the database stay in sync; drift is shown, never hidden. Secret
   fields render name-only and masked. This mock holds example values
   only; the live Admin view reads the settings API. */

const SAGE = '#446B54';
const ORANGE = '#C75109';

type SyncState = 'in-sync' | 'drift' | 'db-ahead' | 'file-ahead';
type SettingsFile = {
  id: string; file: string; title: string; part: string;
  sync: SyncState; driftKeys: string[]; updated: string;
};

export const SETTINGS_FILES: SettingsFile[] = [
  { id: 'post', file: 'settings/post.jsonc', title: 'Blog Posts', part: 'Blog', sync: 'in-sync', driftKeys: [], updated: 'Dec 24, 2026' },
  { id: 'pricing', file: 'settings/pricing.jsonc', title: 'Pricing', part: 'Founding', sync: 'drift', driftKeys: ['founding.trialDays'], updated: 'Dec 23, 2026' },
  { id: 'matching', file: 'settings/matching.jsonc', title: 'Matching', part: 'Hunt + Bounty', sync: 'in-sync', driftKeys: [], updated: 'Dec 22, 2026' },
  { id: 'support', file: 'settings/support.jsonc', title: 'Support', part: 'Support', sync: 'db-ahead', driftKeys: ['replyClockHours'], updated: 'Dec 24, 2026' },
  { id: 'themes', file: 'settings/themes.jsonc', title: 'Themes', part: 'All Sites', sync: 'in-sync', driftKeys: [], updated: 'Dec 24, 2026' },
];

const SYNC_LABEL: Record<SyncState, string> = {
  'in-sync': 'In Sync', drift: 'Drift', 'db-ahead': 'Database Ahead', 'file-ahead': 'File Ahead',
};

function palette(dark: boolean) {
  return dark
    ? { bg: '#16211b', card: '#1f2d24', ink: '#f0ece2', muted: '#a9b8ad', line: '#33463a', field: '#18261e' }
    : { bg: '#faf6ec', card: '#ffffff', ink: '#22302a', muted: '#5d6d63', line: '#e3ddd0', field: '#ffffff' };
}

function SyncBadge({ state, dark }: { state: SyncState; dark: boolean }) {
  const ok = state === 'in-sync';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px',
      borderRadius: 999, fontSize: 12, fontWeight: 700,
      color: ok ? (dark ? '#9fd3ae' : SAGE) : '#ffffff',
      background: ok ? (dark ? '#24382c' : '#e7f0e9') : ORANGE,
    }}>
      <span aria-hidden="true">{ok ? '✓' : '!'}</span>{SYNC_LABEL[state]}
    </span>
  );
}

type Field = {
  key: string; label: string; help: string; widget: string;
  value?: string; options?: string[]; secret?: boolean; brianOnly?: boolean;
};
const POST_GROUPS: { title: string; fields: Field[] }[] = [
  {
    title: 'Publishing Pace',
    fields: [
      { key: 'queue.dailyCap', label: 'Posts Per Day Cap', help: 'Counted posts that may go live in one day. Special one-offs and release notes never count.', widget: 'number', value: '5' },
      { key: 'queue.categoryPerDay', label: 'One Category Per Day', help: 'Each counted post that day is a different category, thinnest first.', widget: 'toggle', value: 'On' },
      { key: 'queue.governorMode', label: 'Governor Mode', help: 'The cap is a ceiling, never a quota to fill.', widget: 'select', value: 'Ceiling', options: ['Ceiling', 'Quota'] },
    ],
  },
  {
    title: 'Post Shape',
    fields: [
      { key: 'post.minInlineVisuals', label: 'Inline Visuals Per Post', help: 'Minimum infographic-style visuals inside each post body.', widget: 'number', value: '2' },
      { key: 'post.voice', label: 'Post Voice', help: 'Posts are written in the first person.', widget: 'select', value: 'First Person', options: ['First Person', 'Third Person'], brianOnly: true },
    ],
  },
  {
    title: 'Senders',
    fields: [
      { key: 'email.resendApiKey', label: 'Resend API Key', help: 'Name only here. The value lives in the secret store and is never shown.', widget: 'secret', secret: true, brianOnly: true },
    ],
  },
];

function FieldRow({ field, dark }: { field: Field; dark: boolean }) {
  const p = palette(dark);
  const input: React.CSSProperties = {
    minHeight: 48, width: '100%', boxSizing: 'border-box', borderRadius: 12,
    border: `1px solid ${p.line}`, background: p.field, color: p.ink,
    padding: '10px 12px', fontSize: 16,
  };
  return (
    <div style={{ padding: '14px 0', borderTop: `1px solid ${p.line}` }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <label style={{ fontWeight: 700, color: p.ink }}>{field.label}</label>
        {field.brianOnly ? (
          <span style={{ fontSize: 11, fontWeight: 700, color: '#ffffff', background: SAGE, borderRadius: 999, padding: '2px 8px' }}>Brian Only</span>
        ) : null}
        <code style={{ fontSize: 12, color: p.muted }}>{field.key}</code>
      </div>
      <p style={{ margin: '4px 0 10px', color: p.muted, fontSize: 14 }}>{field.help}</p>
      {field.secret ? (
        <div style={{ ...input, display: 'flex', alignItems: 'center', gap: 8 }} aria-label={`${field.label}, masked`}>
          <span aria-hidden="true">🔒</span><span>••••••••••••</span>
          <span style={{ color: p.muted, fontSize: 13 }}>Set in the secret store — replace there, never here.</span>
        </div>
      ) : field.widget === 'toggle' ? (
        <button type="button" aria-pressed="true" style={{
          minHeight: 48, minWidth: 120, borderRadius: 999, border: 'none',
          background: SAGE, color: '#ffffff', fontWeight: 700, fontSize: 15, cursor: 'pointer',
        }}>{field.value}</button>
      ) : field.widget === 'select' ? (
        <select style={input} defaultValue={field.value} aria-label={field.label}>
          {(field.options || []).map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input style={input} defaultValue={field.value} inputMode="numeric" aria-label={field.label} />
      )}
    </div>
  );
}

export function AdminSettings({ dark = false, startFile = 'post' }: { dark?: boolean; startFile?: string }) {
  const p = palette(dark);
  const [openId, setOpenId] = useState<string | null>(startFile === 'list' ? null : startFile);
  const open = SETTINGS_FILES.find((f) => f.id === openId) || null;
  const btn: React.CSSProperties = {
    minHeight: 48, borderRadius: 12, padding: '10px 16px', fontWeight: 700,
    fontSize: 15, cursor: 'pointer', border: `1px solid ${p.line}`,
    background: p.card, color: p.ink,
  };
  return (
    <div style={{ background: p.bg, minHeight: '100vh', padding: 20, boxSizing: 'border-box', fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <div style={{ color: ORANGE, fontWeight: 800, fontSize: 12, letterSpacing: 1 }}>⬢ ADMIN PORTAL · SETTINGS</div>
        <h1 style={{ fontFamily: "'DM Serif Display', Georgia, serif", color: p.ink, margin: '6px 0' }}>Settings</h1>
        <p style={{ color: p.muted, marginTop: 0 }}>
          One settings file per part of the site. Edit here and the database and the file stay in sync.
          One file at a time.
        </p>

        {!open ? (
          <div style={{ display: 'grid', gap: 12 }}>
            {SETTINGS_FILES.map((f) => (
              <button key={f.id} type="button" onClick={() => setOpenId(f.id)} style={{
                ...btn, textAlign: 'left', background: p.card, borderRadius: 16, padding: 16,
                display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', flexWrap: 'wrap',
              }}>
                <span>
                  <span style={{ display: 'block', fontSize: 17, color: p.ink }}>{f.title}</span>
                  <code style={{ fontSize: 13, color: p.muted }}>{f.file}</code>
                  <span style={{ display: 'block', fontSize: 13, color: p.muted, marginTop: 4 }}>
                    {f.part} · Updated {f.updated}
                    {f.driftKeys.length ? ` · Differs on ${f.driftKeys.join(', ')}` : ''}
                  </span>
                </span>
                <SyncBadge state={f.sync} dark={dark} />
              </button>
            ))}
          </div>
        ) : (
          <section style={{ background: p.card, border: `1px solid ${p.line}`, borderRadius: 16, padding: 20 }}>
            <button type="button" onClick={() => setOpenId(null)} style={{ ...btn, minHeight: 48 }}>← All Settings Files</button>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginTop: 14 }}>
              <div>
                <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", color: p.ink, margin: 0 }}>{open.title}</h2>
                <code style={{ color: p.muted, fontSize: 13 }}>{open.file} · schema: settings/{open.id}.schema.json</code>
              </div>
              <SyncBadge state={open.sync} dark={dark} />
            </div>
            {open.sync !== 'in-sync' ? (
              <p role="alert" style={{ background: dark ? '#3a2a1c' : '#fdf0e6', color: dark ? '#f3c9a5' : '#7a3a08', borderRadius: 12, padding: 12 }}>
                {SYNC_LABEL[open.sync]}: {open.driftKeys.join(', ')} differs between the file and the database.
                Saving here writes the database and re-syncs the file.
              </p>
            ) : null}
            {(open.id === 'post' ? POST_GROUPS : [{ title: 'Settings', fields: open.driftKeys.map((k) => ({ key: k, label: k, help: 'Rendered from this file schema in the live view.', widget: 'number', value: '' })) }]).map((g) => (
              <div key={g.title} style={{ marginTop: 18 }}>
                <h3 style={{ color: p.ink, margin: '0 0 2px' }}>{g.title}</h3>
                {g.fields.map((f) => <FieldRow key={f.key} field={f} dark={dark} />)}
              </div>
            ))}
            <label style={{ display: 'block', fontWeight: 700, color: p.ink, marginTop: 16 }}>
              Reason For This Change
              <input style={{
                display: 'block', width: '100%', boxSizing: 'border-box', minHeight: 48, marginTop: 8,
                borderRadius: 12, border: `1px solid ${p.line}`, background: p.field, color: p.ink, padding: '10px 12px', fontSize: 16,
              }} placeholder="Written to the audit log with every save" />
            </label>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
              <button type="button" style={{ ...btn, background: ORANGE, color: '#ffffff', border: 'none' }}>Save To Database</button>
              <button type="button" style={btn}>⬇ Export {open.id}.jsonc</button>
              <button type="button" style={btn}>⬆ Import File</button>
            </div>
            <p style={{ color: p.muted, fontSize: 13 }}>
              Export downloads the file exactly as it syncs. Import shows a diff first and never saves without the reason above.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
