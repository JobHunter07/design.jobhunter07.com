import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';
import { tokens } from '../../design/tokens/theme';

// Feedback > Board Setup (Brian, Dec 20 2026 — pipeline: mock -> Storybook
// -> OpenSpec in JobHunter07/plans -> deploy changes -> publish live).
//
// REVISED Dec 20 2026 4:57 PM EST per Brian: the original board setup
// direction ("community-built job hunting tools / hunter-style toolkit") is
// gone. This mock mirrors the current JobHunter07 sites and design system:
// One-and-Done Matching inside JobHunter07, either side hunts, neither is
// prey, the target is always the role/Need.
//
// The board itself is third-party Fider at feedback.jobhunter07.com; its UI
// is not our component. This story is the approved design artifact the live
// board is tested against (branding via Fider Custom CSS, tags, statuses,
// triage rules).
//
// Token note, drift recorded not silently changed: Brian's revised mock
// values (primary #4E6D4F, secondary amber #F59E0B, text #1B1F1A, border
// #E7E5E4) sit next to the canonical tokens in theme.ts (sage #446B54,
// burntOrange #E86A2C, ink #22301F, border #E7E2D4, cream bg #F3F1EA shared).
// The mock renders Brian's revised values; Fider Custom CSS should use the
// canonical tokens unless Brian picks the mock values exactly.

const creamBg = '#F3F1EA';
const primary = '#4E6D4F';
const headerSage = '#33513A'; // header distinctly darker than the hero
const amber = '#F59E0B';
const ctaOrange = '#D97706';
const text = '#1B1F1A';
const muted = '#5C645B';
const border = '#E7E5E4';

const tags = [
  'Hunt (Seekers)',
  'Bounty (Talent Hunters)',
  'One-and-Done Matching',
  'Always Hunting',
  'Skill Training',
  'Blog & Book',
  'Bug Report',
  'Feature Idea',
];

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
    votes: '–',
    title: 'One-and-Done Matching — Five Hard Gates, Then A Fit Score',
    body: 'Pay, Remote, Contract Shape, Work Authorization, Availability first. Then a 0–100 Fit Score. No match dressed up as a match.',
    status: 'IN PROGRESS',
    statusBg: '#E3EFDB',
    statusColor: '#3F612F',
    meta: 'One-and-Done Matching',
  },
  {
    votes: '–',
    title: 'Always Hunting — Jobs Lined Up Before You Need Them',
    body: 'Hunting runs 24/7/365 behind the scenes while you work and sleep. Click available, matches are already waiting.',
    status: 'IN PROGRESS',
    statusBg: '#E3EFDB',
    statusColor: '#3F612F',
    meta: 'Always Hunting',
  },
  {
    votes: '–',
    title: '48-Hour Reply Clock — No More Ghosting',
    body: 'The whole interview process stated up front, and a reply inside 48 hours. Either side hunts, neither is prey.',
    status: 'IN PROGRESS',
    statusBg: '#E3EFDB',
    statusColor: '#3F612F',
    meta: 'Bounty (Talent Hunters)',
  },
  {
    votes: '–',
    title: 'Skill Training + Leveling — Live In Hunt',
    body: 'Close the gap before you need the job. Tell us which skills and sources to add next.',
    status: 'LIVE',
    statusBg: '#4E6D4F',
    statusColor: '#FFFFFF',
    meta: 'Skill Training',
  },
];

const field: React.CSSProperties = {
  border: `1px solid ${border}`,
  borderRadius: 8,
  padding: '9px 10px',
  fontSize: 13,
  color: muted,
  marginBottom: 8,
  background: tokens.white,
};

function BoardMock() {
  return (
    <div
      style={{
        fontFamily: '"DM Sans", system-ui, sans-serif',
        color: text,
        background: creamBg,
        border: `1px solid ${border}`,
        borderRadius: 14,
        overflow: 'hidden',
        maxWidth: 980,
        margin: '0 auto',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          background: headerSage,
          color: tokens.white,
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flexWrap: 'wrap',
        }}
      >
        {/* Actual current JobHunter07 logo asset (public/jobhunter07-logo.png,
            copied from the brand master) — never a text/SVG-glyph compass. */}
        <img
          src="/jobhunter07-logo.png"
          alt="JobHunter07 logo"
          width={36}
          height={36}
          style={{ borderRadius: 8, display: 'block' }}
        />
        <div>
          <strong style={{ fontSize: 15 }}>JobHunter07</strong>
          <small
            style={{
              display: 'block',
              opacity: 0.85,
              fontSize: 10,
              letterSpacing: '.08em',
            }}
          >
            FEEDBACK.JOBHUNTER07.COM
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
          <span style={{ borderBottom: `2px solid ${amber}`, paddingBottom: 2 }}>All Feedback</span>
          <span>Roadmap</span>
          <span>Posts Feed</span>
          <span>Tom ▾</span>
        </nav>
      </div>

      <div style={{ padding: '18px 14px 4px' }}>
        <h1 style={{ fontSize: 24, margin: 0, color: headerSage }}>JobHunter07 Feedback</h1>
      </div>

      <div style={{ padding: 14, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <section style={{ flex: '1 1 320px', minWidth: 280 }}>
          <h2 style={{ fontSize: 19, margin: '0 0 8px', lineHeight: 1.25 }}>
            Tell Us What To Build Next
          </h2>
          <p style={{ fontSize: 13, lineHeight: 1.5, margin: '0 0 10px', color: muted }}>
            We&rsquo;re building One-and-Done Matching inside JobHunter07: seekers hunt roles,
            Talent Hunters hunt talent, and neither side is prey — the target is always the role.
            Five hard gates first, then a Fit Score, with the whole interview process up front.
          </p>
          <p style={{ fontSize: 13, lineHeight: 1.5, margin: '0 0 10px', color: muted }}>
            Seekers, Talent Hunters, recruiters — what slows you down? Your Work Profile replaces
            the resume, hunting runs Always Hunting 24/7/365, and seekers are free forever. Vote
            on what matters, or drop your own idea.
          </p>
          <div
            style={{
              background: tokens.white,
              border: `1px solid ${border}`,
              borderRadius: 10,
              padding: 12,
            }}
          >
            <div style={field}>Enter a title here</div>
            <div style={field}>Describe your idea…</div>
            <button
              type="button"
              style={{
                background: ctaOrange,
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
              {tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 11,
                    background: creamBg,
                    border: `1px solid ${primary}`,
                    color: headerSage,
                    borderRadius: 999,
                    padding: '3px 9px',
                  }}
                >
                  {tag}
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
                border: `1px solid ${border}`,
                borderRadius: 10,
                padding: 12,
                marginBottom: 10,
                display: 'flex',
                gap: 12,
              }}
            >
              <div style={{ textAlign: 'center', minWidth: 44 }}>
                <div style={{ color: amber, fontSize: 15 }}>▲</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: primary }}>{post.votes}</div>
                <div style={{ fontSize: 10, color: muted }}>Vote</div>
              </div>
              <div>
                <h3 style={{ fontSize: 14, margin: '0 0 4px', lineHeight: 1.35 }}>{post.title}</h3>
                <p style={{ fontSize: 12, margin: '0 0 6px', color: muted }}>{post.body}</p>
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
                <span style={{ fontSize: 11, color: muted }}>{post.meta}</span>
              </div>
            </article>
          ))}
        </section>
      </div>

      <footer
        style={{
          padding: '12px 14px',
          background: tokens.white,
          borderTop: `1px solid ${border}`,
          fontSize: 12.5,
          lineHeight: 1.65,
          color: text,
        }}
      >
        <strong>Setup Being Approved:</strong>
        <br />
        <strong style={{ color: '#92400E' }}>REPLACE</strong> title, welcome copy, and tags to the
        current JobHunter07 direction — the old community-toolkit direction is gone
        <br />
        <strong style={{ color: '#92400E' }}>ADD</strong> custom CSS from the design tokens · seed
        starter posts with honest statuses · “Feedback” links from root, Hunt, Bounty, and the
        blog
        <br />
        <strong style={{ color: '#92400E' }}>RUN</strong> Tom triages daily (status + reply),
        weekly summary to Brian, monthly export backup · free Fider plan, no spend
      </footer>
    </div>
  );
}

function Guidelines() {
  const wrap: React.CSSProperties = {
    fontFamily: '"DM Sans", system-ui, sans-serif',
    color: text,
    maxWidth: 760,
    lineHeight: 1.55,
  };
  const h2: React.CSSProperties = { color: headerSage, fontSize: 20, margin: '22px 0 6px' };
  return (
    <div style={wrap}>
      <h1 style={{ fontFamily: 'Georgia, serif', color: headerSage, marginBottom: 4 }}>
        Feedback Board — Guidelines
      </h1>
      <div style={{ width: 44, height: 4, background: amber, borderRadius: 2 }} />
      <p>
        The board at feedback.jobhunter07.com is third-party Fider. This story is the design
        artifact we test the live board against; the OpenSpec change lives in the planning repo
        (JobHunter07/plans) because there is no feedback repo. Revised Dec 20 2026: mirror the
        current JobHunter07 sites — the original community-toolkit direction is gone.
      </p>

      <h2 style={h2}>Branding Tokens</h2>
      <p>
        Cream background #F3F1EA, white cards, primary sage #4E6D4F with the header distinctly
        darker than the hero, secondary amber #F59E0B with burnt-orange CTA accents, text #1B1F1A,
        muted #5C645B, border #E7E5E4. Same logo as Hunt/Bounty: the actual JobHunter07 logo
        asset (dark-green rounded square, gold/green compass arrow north, crosshair ticks,
        pine-tree silhouette — public/jobhunter07-logo.png, never a text or SVG-glyph compass) +
        “JobHunter07” wordmark + “FEEDBACK.JOBHUNTER07.COM” subline. Title Case headings,
        sentence-case body. Drift vs canonical theme.ts tokens (sage {tokens.sage}, burntOrange{' '}
        {tokens.burntOrange}, ink {tokens.ink}) is noted in the story source; Custom CSS prefers
        canonical tokens unless Brian picks the mock values.
      </p>

      <h2 style={h2}>Copy Direction</h2>
      <p>
        One-and-Done Matching inside JobHunter07. Either side hunts, neither is prey, the target is
        always the role/Need. Seekers hunt roles, Talent Hunters hunt talent, recruiters are Bounty
        targets — never the enemy. Five hard gates, then a 0–100 Fit Score. Whole interview process
        up front, 48-hour reply clock, Always Hunting 24/7/365, Work Profile replaces the resume,
        seekers free forever. Board title “JobHunter07 Feedback”, welcome header “Tell Us What To
        Build Next”.
      </p>

      <h2 style={h2}>Tag Rules</h2>
      <p>
        Tags mirror the sites: Hunt (Seekers), Bounty (Talent Hunters), One-and-Done Matching,
        Always Hunting, Skill Training, Blog &amp; Book, Bug Report, Feature Idea. The generic tag
        set from the first setup is replaced. Every post gets a surface tag plus a type tag where
        one fits. No coin wording anywhere on the board.
      </p>

      <h2 style={h2}>Honest Status Rule</h2>
      <p>
        Feature Truth applies: a post&rsquo;s status matches reality — Open, Planned, In Progress,
        Live, Completed, Declined — never dressed up. Seed posts carry the same honest status as
        the feature itself (One-and-Done Matching, Always Hunting, and the 48-hour reply clock are
        in progress; Skill Training + Leveling is live in Hunt), and the Roadmap page is driven by
        those statuses.
      </p>

      <h2 style={h2}>Triage Rules</h2>
      <p>
        Public board, open sign-ups, ATOM feed on; this Fider version has no moderation-approval
        toggle, so Tom triages daily — status set, a reply on every new post, duplicates merged —
        with a weekly summary to Brian. Feedback links live on root, Hunt, Bounty, and the blog.
        Monthly Export backup because the board is third-party. Free Fider plan; no spend without
        Brian&rsquo;s word.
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
          'Approved mock + guidelines for the third-party Fider feedback board (feedback.jobhunter07.com), revised Dec 20 2026 to mirror the current JobHunter07 sites. Pipeline: mock -> Storybook -> OpenSpec (JobHunter07/plans) -> deploy changes -> publish live. Used on: Feedback board branding, tags, statuses, triage.',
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
