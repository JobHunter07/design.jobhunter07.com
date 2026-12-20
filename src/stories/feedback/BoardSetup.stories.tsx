import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../../design/tokens/theme';

// Feedback > Board Setup (Brian, Dec 20 2026 — pipeline: mock -> Storybook
// -> OpenSpec in JobHunter07/plans -> deploy changes -> publish live).
//
// The board itself is third-party Fider at feedback.jobhunter07.com; its UI
// is not our component. This story is the approved design artifact the live
// board is tested against (branding via Fider Custom CSS, tags, statuses,
// triage rules). Mock approved by Brian in chat Dec 20 2026.
//
// Token drift, noted not silently changed: the approved mock header sage
// #5F7D54 is lighter than the canonical token sage #446B54, and its button
// orange #E07A2F sits next to canonical burntOrange #E86A2C. The mock below
// renders the approved hexes; when Fider Custom CSS is applied, prefer the
// canonical tokens unless Brian picks the exact mock values.

const mockSage = '#5F7D54';
const mockOrange = '#E07A2F';
const boardBg = '#E9F0E4';
const cardBorder = '#D5E0CB';
const chipBorder = '#B9CDA9';
const softText = '#3C4A38';
const faintText = '#7A8774';

const existingTags = [
  'Feature Ideas',
  'Bug Reports',
  'Job Tracking',
  'AI Assistance',
  'Automation',
  'Usability / UX',
  'Integrations',
  'Mobile App',
  'Browser Extension',
  'Community & Support',
];
const newTags = ['Hunt (Seekers)', 'Bounty (Talent Hunters)', 'Blog & Book'];

type Post = {
  votes: string;
  title: string;
  body: string;
  status: string;
  statusBg: string;
  statusColor: string;
  meta: string;
};

const posts: Post[] = [
  {
    votes: '1',
    title: 'A Job Search Platform Built by Job Hunters — For Job Hunters',
    body: 'Existing post, kept as-is.',
    status: 'IN PROGRESS',
    statusBg: '#E3EFDB',
    statusColor: '#3F612F',
    meta: '0 comments',
  },
  {
    votes: '–',
    title: 'Seed: One-and-Done Matching — Gates First, Then Fit Score',
    body: 'Starter post so visitors see what to vote on. Honest status only.',
    status: 'IN PROGRESS',
    statusBg: '#E3EFDB',
    statusColor: '#3F612F',
    meta: 'Hunt (Seekers)',
  },
  {
    votes: '–',
    title: 'Seed: Always Hunting — Jobs Lined Up Before You Need Them',
    body: 'Starter post, status matches reality.',
    status: 'PLANNED',
    statusBg: '#FDEEDA',
    statusColor: '#9A4D12',
    meta: 'Feature Ideas',
  },
  {
    votes: '–',
    title: 'Your Idea Here — Seekers And Talent Hunters Vote',
    body: 'Top-voted ideas feed what we build next, alongside the surveys.',
    status: 'OPEN',
    statusBg: '#E8EDF5',
    statusColor: '#3C4A63',
    meta: 'Community & Support',
  },
];

const chip = (isNew: boolean): React.CSSProperties => ({
  fontSize: 11,
  background: isNew ? '#FDEEDA' : tokens.white,
  border: `1px solid ${isNew ? mockOrange : chipBorder}`,
  color: isNew ? '#9A4D12' : '#43563D',
  fontWeight: isNew ? 700 : 400,
  borderRadius: 999,
  padding: '3px 9px',
});

const field: React.CSSProperties = {
  border: '1px solid #CCD8C2',
  borderRadius: 8,
  padding: '9px 10px',
  fontSize: 13,
  color: faintText,
  marginBottom: 8,
  background: '#FBFDF9',
};

function BoardMock() {
  return (
    <div
      style={{
        fontFamily: '"DM Sans", system-ui, sans-serif',
        color: tokens.ink,
        background: boardBg,
        border: '1px solid #C9D8BF',
        borderRadius: 14,
        overflow: 'hidden',
        maxWidth: 980,
        margin: '0 auto',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          background: mockSage,
          color: tokens.white,
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flexWrap: 'wrap',
        }}
      >
        <div
          aria-hidden
          style={{
            width: 30,
            height: 30,
            background: tokens.ink,
            borderRadius: 7,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 17,
            color: '#F2A65A',
          }}
        >
          ◎
        </div>
        <div>
          <strong style={{ fontSize: 15 }}>JobHunter07</strong>
          <small style={{ display: 'block', opacity: 0.85, fontSize: 11 }}>
            Community-Built Job Hunting Tools · Feedback
          </small>
        </div>
        <nav
          style={{
            marginLeft: 'auto',
            fontSize: 12,
            display: 'flex',
            gap: 12,
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <span style={{ borderBottom: `2px solid ${mockOrange}`, paddingBottom: 2 }}>
            All Feedback
          </span>
          <span>Roadmap</span>
          <span>Posts Feed</span>
          <span>Tom ▾</span>
        </nav>
      </div>

      <div style={{ padding: 14, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <section style={{ flex: '1 1 320px', minWidth: 280 }}>
          <h2 style={{ fontSize: 19, margin: '0 0 8px', lineHeight: 1.25 }}>
            Have an idea? We&rsquo;d love to hear it.
          </h2>
          <p style={{ fontSize: 13, lineHeight: 1.5, margin: '0 0 10px', color: softText }}>
            JobHunter07 is a community-driven job-hunting platform built by the people who use
            it. No corporations. No gatekeepers. Just a shared mission to build better tools for
            finding work.
          </p>
          <p style={{ fontSize: 13, lineHeight: 1.5, margin: '0 0 10px', color: softText }}>
            <strong>What slows you down in your job search?</strong> Drop your ideas here — every
            suggestion helps shape the platform we&rsquo;re building together.
          </p>
          <div
            style={{
              background: tokens.white,
              border: `1px solid ${cardBorder}`,
              borderRadius: 10,
              padding: 12,
            }}
          >
            <div style={field}>Enter a title here</div>
            <div style={field}>Describe your idea…</div>
            <button
              type="button"
              style={{
                background: mockOrange,
                color: tokens.white,
                border: 'none',
                borderRadius: 8,
                padding: '10px 14px',
                fontSize: 13,
                fontWeight: 700,
                width: '100%',
                cursor: 'pointer',
              }}
            >
              Submit Idea
            </button>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              {existingTags.map((tag) => (
                <span key={tag} style={chip(false)}>
                  {tag}
                </span>
              ))}
              {newTags.map((tag) => (
                <span key={tag} style={chip(true)}>
                  + {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section style={{ flex: '1 1 380px', minWidth: 280 }}>
          {posts.map((post) => (
            <article
              key={post.title}
              style={{
                background: tokens.white,
                border: `1px solid ${cardBorder}`,
                borderRadius: 10,
                padding: 12,
                marginBottom: 10,
                display: 'flex',
                gap: 12,
              }}
            >
              <div style={{ textAlign: 'center', minWidth: 44 }}>
                <div style={{ color: mockOrange, fontSize: 15 }}>▲</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: mockSage }}>{post.votes}</div>
                <div style={{ fontSize: 10, color: faintText }}>Vote</div>
              </div>
              <div>
                <h3 style={{ fontSize: 14, margin: '0 0 4px', lineHeight: 1.35 }}>{post.title}</h3>
                <p style={{ fontSize: 12, margin: '0 0 6px', color: softText }}>{post.body}</p>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: '.04em',
                    borderRadius: 4,
                    padding: '2px 7px',
                    background: post.statusBg,
                    color: post.statusColor,
                  }}
                >
                  {post.status}
                </span>{' '}
                <span style={{ fontSize: 11, color: faintText }}>{post.meta}</span>
              </div>
            </article>
          ))}
        </section>
      </div>

      <footer
        style={{
          padding: '12px 14px',
          background: tokens.white,
          borderTop: `1px solid ${cardBorder}`,
          fontSize: 12.5,
          lineHeight: 1.65,
          color: '#33422F',
        }}
      >
        <strong>Setup Being Approved:</strong>
        <br />
        <strong style={{ color: '#3F612F' }}>KEEP</strong> title, welcome wording, logo, 10 tags,
        public board + open sign-ups + ATOM feed
        <br />
        <strong style={{ color: '#9A4D12' }}>ADD</strong> 3 surface tags (Hunt / Bounty / Blog
        &amp; Book) · sage + burnt-orange custom CSS · seed starter posts · “Feedback” links from
        Hunt, Bounty, blog, root
        <br />
        <strong style={{ color: '#9A4D12' }}>RUN</strong> Tom triages daily (status + reply),
        weekly summary to Brian, monthly export backup · free Fider plan, no spend
      </footer>
    </div>
  );
}

function Guidelines() {
  const wrap: React.CSSProperties = {
    fontFamily: '"DM Sans", system-ui, sans-serif',
    color: tokens.ink,
    maxWidth: 760,
    lineHeight: 1.55,
  };
  const h2: React.CSSProperties = { color: tokens.deepSage, fontSize: 20, margin: '22px 0 6px' };
  return (
    <div style={wrap}>
      <h1 style={{ fontFamily: 'Georgia, serif', color: tokens.deepSage, marginBottom: 4 }}>
        Feedback Board — Guidelines
      </h1>
      <div style={{ width: 44, height: 4, background: tokens.burntOrange, borderRadius: 2 }} />
      <p>
        The board at feedback.jobhunter07.com is third-party Fider. This story is the design
        artifact we test the live board against; the OpenSpec change lives in the planning repo
        (JobHunter07/plans) because there is no feedback repo.
      </p>

      <h2 style={h2}>Branding Tokens</h2>
      <p>
        Lighter sage green header (approved mock #5F7D54; canonical token sage is {tokens.sage} —
        drift noted, prefer the token in Fider Custom CSS unless Brian picks the exact mock
        value), burnt-orange primary action (mock #E07A2F; canonical {tokens.burntOrange}), white
        cards on a sage-tinted ground, dark square compass logo mark + wordmark + site subline —
        same Hunt logo as every site. Title Case headings, sentence-case body. No blue/purple.
      </p>

      <h2 style={h2}>Tag Rules</h2>
      <p>
        Keep the existing 10 tags (Feature Ideas, Bug Reports, Job Tracking, AI Assistance,
        Automation, Usability / UX, Integrations, Mobile App, Browser Extension, Community &amp;
        Support) and add 3 surface tags: Hunt (Seekers), Bounty (Talent Hunters), Blog &amp; Book.
        Every post gets a surface tag plus a type tag where one fits. No coin wording anywhere on
        the board.
      </p>

      <h2 style={h2}>Honest Status Rule</h2>
      <p>
        Feature Truth applies: a post&rsquo;s status matches reality — Open, Planned, In Progress,
        Completed, Declined — never dressed up. Seed posts carry the same honest status as the
        feature itself, and the Roadmap page is driven by those statuses.
      </p>

      <h2 style={h2}>Triage Rules</h2>
      <p>
        Public board, open sign-ups, ATOM feed on; this Fider version has no moderation-approval
        toggle, so Tom triages daily — status set, a reply on every new post, duplicates merged —
        with a weekly summary to Brian. Feedback feeds product decisions alongside the surveys,
        which stay. Monthly Export backup because the board is third-party. Free Fider plan; no
        spend without Brian&rsquo;s word.
      </p>
    </div>
  );
}

const meta = {
  title: 'Feedback/Board Setup',
  component: BoardMock,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Approved mock + guidelines for the third-party Fider feedback board (feedback.jobhunter07.com). Pipeline: mock -> Storybook -> OpenSpec (JobHunter07/plans) -> deploy changes -> publish live. Used on: Feedback board branding, tags, statuses, triage.',
      },
    },
  },
} satisfies Meta<typeof BoardMock>;

export default meta;

export const Mock: StoryObj<typeof meta> = {
  name: 'Board Setup Mock',
};

export const Rules: StoryObj<typeof meta> = {
  name: 'Guidelines',
  render: () => <Guidelines />,
};
