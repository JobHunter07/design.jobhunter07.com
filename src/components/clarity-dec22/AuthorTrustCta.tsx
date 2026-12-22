import React from 'react';

// Clarity Dec 22 #5 mock: blog readers read 3-32 min but never click
// product CTAs; only follow-through was the About page. Author-trust
// bridge in Brian's first-person voice, honest numbers, native only.
// Sage/orange on white, serif editorial (v2 feel). No em dashes in copy.
const sage = '#446B54';
const ink = '#17352A';
const cta = '#C75109';
const border = '#C9DCCF';
const pale = '#F5F9F6';
const serif = "'DM Serif Display', Georgia, serif";
const sans = "'DM Sans', system-ui, sans-serif";

export const AUTHOR_PHOTO = 'https://blog.jobhunter07.com/images/about-author.jpg';

export function AuthorTrustCtaEnd() {
  return (
    <section aria-label="About the author" style={{ fontFamily: sans, background: '#fff', border: `1px solid ${border}`, borderRadius: 20, padding: 28, maxWidth: 760, color: ink }}>
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <img src={AUTHOR_PHOTO} alt="Brian Davis at his desk writing" width={112} height={112} style={{ borderRadius: 16, objectFit: 'cover', flex: '0 0 auto' }} />
        <div style={{ flex: '1 1 320px', minWidth: 260 }}>
          <p style={{ margin: '0 0 6px', fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: sage }}>Written By The Builder</p>
          <h2 style={{ fontFamily: serif, fontSize: 28, lineHeight: 1.15, margin: '0 0 10px', fontWeight: 400 }}>I Am Brian Davis. I Built This From Inside The Hunt.</h2>
          <p style={{ margin: '0 0 10px', fontSize: 16, lineHeight: 1.55 }}>
            I am a senior .NET developer who lived the silence this blog writes about, so I built the fix instead of just describing it. I publish my numbers as I go, zeros included, and I hold my own system to the rules in these posts.
          </p>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55 }}>
            Either side hunts, neither is prey. The target is always the role.
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '20px 0' }}>
        {[
          ['Seekers', '$0, free forever'],
          ['Reply Clock', '48 hours, both sides'],
          ['Before Any Match', '5 hard gates pass'],
        ].map(([label, value]) => (
          <div key={label} style={{ background: pale, border: `1px solid ${border}`, borderRadius: 14, padding: '12px 16px', flex: '1 1 180px' }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: sage }}>{label}</div>
            <div style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>{value}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <a href="https://hunt.jobhunter07.com" style={{ background: cta, color: '#fff', fontWeight: 700, fontSize: 16, padding: '13px 22px', borderRadius: 26, textDecoration: 'none' }}>Start Hunting Free</a>
        <a href="https://bounty.jobhunter07.com" style={{ background: '#fff', color: sage, border: `2px solid ${sage}`, fontWeight: 700, fontSize: 16, padding: '11px 20px', borderRadius: 26, textDecoration: 'none' }}>Hiring? Set The Bounty</a>
        <a href="https://blog.jobhunter07.com/about/" style={{ color: sage, fontWeight: 600, fontSize: 15 }}>More About Me</a>
      </div>
    </section>
  );
}

export function AuthorTrustCtaSlim() {
  return (
    <aside aria-label="About the author" style={{ fontFamily: sans, background: pale, border: `1px solid ${border}`, borderLeft: `5px solid ${cta}`, borderRadius: 14, padding: '16px 20px', maxWidth: 760, color: ink, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
      <img src={AUTHOR_PHOTO} alt="Brian Davis" width={52} height={52} style={{ borderRadius: '50%', objectFit: 'cover', flex: '0 0 auto' }} />
      <p style={{ margin: 0, flex: '1 1 300px', fontSize: 15.5, lineHeight: 1.5 }}>
        <strong>I do not just write about this. I built it.</strong> Seekers hunt free forever, pay is shown up front, and every match carries a 48-hour reply clock.
      </p>
      <a href="https://hunt.jobhunter07.com" style={{ background: cta, color: '#fff', fontWeight: 700, fontSize: 15, padding: '11px 18px', borderRadius: 26, textDecoration: 'none', whiteSpace: 'nowrap' }}>See How It Works</a>
    </aside>
  );
}
