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

      <h2 style={h2}>Polish Round 2 Rules</h2>
      <p>
        Header is full-bleed dark sage with no white margins; only the active nav tab carries the
        amber underline — no stray underlines. Logo at 44px with the FEEDBACK.JOBHUNTER07.COM
        subline, actual brand master only. Welcome copy sits in a sage hero card with the
        One-and-Done kicker. The submit plus is burnt orange; no Fider-default blue anywhere. The
        Filter/Sort bar is white with Search fully inside — never paint it header sage (round 1
        broad selectors did). Started pills are sage; tag dots are sage/fire only. Fider limits
        kept honest: vote stays bottom-left on cards and Roadmap is Pro-gated on the free plan.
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

// Polish Round 2 (Brian approved mock-v4-polish.html Dec 20 2026 5:37 PM EST
// after iPad review "needs work"). Renders the approved mock in Fider's
// real layout; live board CSS deploy + re-shoot + E2E follow this story.

const polish = {
  cream: '#F3F1EA',
  headerSage: '#33513A',
  amber: '#F59E0B',
  sage: '#446B54',
  fire: '#E86A2C',
  ink: '#22301F',
  border: '#E7E2D4',
  heroBg: '#e6ecdd',
  heroBorder: '#c3d2b6',
  kicker: '#b45309',
  muted: '#5C645B',
  pillBg: '#e3efdb',
  pillBorder: '#a9c493',
} as const;

function PolishCard(props: {
  title: string;
  body: string;
  tags: { label: string; fire?: boolean }[];
}) {
  return (
    <article
      style={{
        background: '#fff',
        border: `1px solid ${polish.border}`,
        borderRadius: 16,
        padding: 22,
        marginBottom: 16,
        boxShadow: '0 1px 4px rgba(34,48,31,.07)',
      }}
    >
      <h3 style={{ margin: '0 0 10px', fontSize: 19 }}>{props.title}</h3>
      <p style={{ margin: '0 0 16px', lineHeight: 1.6, color: '#3c463a' }}>{props.body}</p>
      {props.tags.map((tag) => (
        <span
          key={tag.label}
          style={{ fontSize: 13, color: polish.sage, fontWeight: 600, marginRight: 18 }}
        >
          <i
            style={{
              display: 'inline-block',
              width: 9,
              height: 9,
              borderRadius: '50%',
              background: tag.fire ? polish.fire : polish.sage,
              marginRight: 6,
            }}
          />
          {tag.label}
        </span>
      ))}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 18,
        }}
      >
        <span>
          <b style={{ fontSize: 20, color: polish.sage }}>1</b>{' '}
          <span style={{ color: polish.muted }}>Vote</span>
        </span>
        <span
          style={{
            background: polish.pillBg,
            color: polish.headerSage,
            border: `1px solid ${polish.pillBorder}`,
            fontWeight: 800,
            fontSize: 12.5,
            borderRadius: 999,
            padding: '5px 14px',
          }}
        >
          Started
        </span>
      </div>
    </article>
  );
}

function FeedbackPolishRound2() {
  return (
    <div
      style={{
        margin: 0,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        background: polish.cream,
        color: polish.ink,
        minHeight: '100vh',
      }}
    >
      {/* Full-bleed header: no white margins, no stray underlines — active tab only */}
      <header
        style={{
          background: polish.headerSage,
          color: '#fff',
          borderBottom: `4px solid ${polish.amber}`,
          padding: '12px 28px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <img
          src="/jobhunter07-logo.png"
          alt="JobHunter07 logo"
          style={{ width: 44, height: 44, borderRadius: 10 }}
        />
        <div>
          <b style={{ fontSize: 21, display: 'block', lineHeight: 1.1 }}>JobHunter07 Feedback</b>
          <small style={{ fontSize: 10, letterSpacing: '.18em', opacity: 0.85, fontWeight: 700 }}>
            FEEDBACK.JOBHUNTER07.COM
          </small>
        </div>
        <nav style={{ marginLeft: 28, display: 'flex', gap: 22, fontSize: 15 }}>
          <span
            style={{ borderBottom: `3px solid ${polish.amber}`, paddingBottom: 4, fontWeight: 700 }}
          >
            All Feedback
          </span>
          <span>Roadmap</span>
        </nav>
        <div
          style={{
            marginLeft: 'auto',
            display: 'flex',
            gap: 18,
            alignItems: 'center',
            fontSize: 18,
          }}
        >
          <span
            style={{
              background: polish.fire,
              width: 34,
              height: 34,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            BD
          </span>
        </div>
      </header>

      <main
        style={{
          display: 'grid',
          gridTemplateColumns: '360px 1fr',
          gap: 28,
          maxWidth: 1240,
          margin: '0 auto',
          padding: 28,
        }}
      >
        {/* Sage hero card with kicker around the welcome copy */}
        <section
          style={{
            background: polish.heroBg,
            border: `1px solid ${polish.heroBorder}`,
            borderRadius: 16,
            padding: 22,
            height: 'fit-content',
          }}
        >
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 800,
              letterSpacing: '.16em',
              color: polish.kicker,
            }}
          >
            ONE-AND-DONE MATCHING · EITHER SIDE HUNTS, NEITHER IS PREY
          </div>
          <h1 style={{ fontSize: 34, lineHeight: 1.12, margin: '8px 0 14px' }}>
            Tell Us What To Build Next
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: '#33422f' }}>
            Seekers hunt roles. Talent Hunters hunt talent. The target is always the role — never
            a person.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: '#33422f' }}>
            One-and-Done Matching: five hard gates first (Pay, Remote, Contract Shape, Work
            Authorization, Availability), then a 0–100 Fit Score. The whole interview process up
            front, a 48-hour reply clock, and Always Hunting behind the scenes while you work and
            sleep.
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: '#33422f' }}>
            Vote on what matters most, or drop your own idea. Seekers are free forever — and
            recruiters, you&apos;re invited too: you&apos;re Bounty targets, never the enemy.
          </p>
        </section>

        <section>
          <div
            style={{
              background: '#fff',
              border: `1px solid ${polish.border}`,
              borderRadius: 16,
              padding: '18px 22px',
              display: 'flex',
              gap: 16,
              alignItems: 'center',
              boxShadow: '0 1px 4px rgba(34,48,31,.07)',
              fontSize: 17,
              color: polish.muted,
            }}
          >
            <span
              style={{
                width: 38,
                height: 38,
                border: `3px solid ${polish.fire}`,
                color: polish.fire,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                fontSize: 24,
                fontWeight: 700,
                flex: 'none',
              }}
            >
              +
            </span>
            Seekers and Talent Hunters — tell us what to build next.
          </div>

          {/* White Filter/Sort bar, Search fully inside */}
          <div
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'center',
              margin: '16px 0',
              background: '#fff',
              border: `1px solid ${polish.border}`,
              borderRadius: 12,
              padding: 8,
            }}
          >
            {['▽ FILTER', 'SORT BY: TRENDING'].map((label) => (
              <span
                key={label}
                style={{
                  border: `1px solid ${polish.heroBorder}`,
                  background: '#eef2e8',
                  color: '#35503a',
                  borderRadius: 8,
                  padding: '8px 14px',
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: '.03em',
                }}
              >
                {label}
              </span>
            ))}
            <span
              style={{
                marginLeft: 'auto',
                border: `1px solid ${polish.border}`,
                borderRadius: 8,
                padding: '9px 14px',
                color: '#8a9184',
                minWidth: 190,
                background: '#fff',
              }}
            >
              Search
            </span>
          </div>

          <PolishCard
            title="48-Hour Reply Clock — No More Ghosting"
            body="Every hunt gets an answer on the clock, both sides. Talent Hunters state the whole process up front and reply within 48 hours at every stage; seekers answer on the same clock."
            tags={[{ label: 'Bounty (Talent Hunters)', fire: true }, { label: 'One-and-Done Matching' }]}
          />
          <PolishCard
            title="Always Hunting — Jobs Lined Up Before You Need Them"
            body="The worst time to update your skills and hunt is after job loss. JobHunter07 hunts 24/7/365 behind the scenes while you work and sleep, so roles are lined up day one."
            tags={[{ label: 'Always Hunting' }, { label: 'Hunt (Seekers)' }]}
          />
        </section>
      </main>

      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto 28px',
          padding: '0 28px',
          fontSize: 13.5,
          lineHeight: 1.7,
          color: '#33422f',
        }}
      >
        <b>Polish round 2 — what changes vs the iPad shot:</b> full-bleed header (no white
        margins, no stray orange underlines — only the active tab), bigger logo +
        FEEDBACK.JOBHUNTER07.COM subline, sage hero card with kicker around the welcome copy,
        orange plus icon, white Filter/Sort bar with Search fully inside, sage Started pills (no
        blue outline), tag dots only sage/fire. Fider limits kept honest: vote stays bottom-left
        on cards, Roadmap stays Pro-gated.
      </div>
    </div>
  );
}

export const PolishRound2: StoryObj<typeof meta> = {
  name: 'Polish Round 2',
  parameters: { layout: 'fullscreen' },
  render: () => <FeedbackPolishRound2 />,
};

// Feedback Links (Brian approved mock 2026-12-20 6:09 PM EST: "Approve —
// add the Feedback links like the mock, proper process per repo").
// One consistent link to https://feedback.jobhunter07.com/ on each site, in
// the nav/footer pattern each site already uses: "Feedback" in the root
// header nav with the amber underline; "Tell Us What To Build Next →" in
// the Hunt, Bounty, and blog footers (blog beside Roadmap). Hunt footer
// only — never inside the wizard. No coin wording on Bounty.

const feedbackUrl = 'https://feedback.jobhunter07.com/';

const links = {
  cream: '#F3F1EA',
  ink: '#22301F',
  muted: '#4a5a44',
  sage: '#446B54',
  headerSage: '#33513A',
  amber: '#F59E0B',
  fire: '#E86A2C',
  kicker: '#b45309',
  cardBorder: '#E7E2D4',
  footBg: '#eef2e8',
  footBorder: '#c3d2b6',
  noteBg: '#e6ecdd',
} as const;

function LinkCard(props: { site: string; why: string; children: React.ReactNode }) {
  return (
    <section
      style={{
        background: '#fff',
        border: `1px solid ${links.cardBorder}`,
        borderRadius: 16,
        padding: 20,
        margin: '0 0 16px',
        boxShadow: '0 1px 3px rgba(34,48,31,.06)',
      }}
    >
      <div
        style={{
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: '.12em',
          textTransform: 'uppercase',
          color: links.sage,
          marginBottom: 12,
        }}
      >
        {props.site}
      </div>
      {props.children}
      <p style={{ color: links.muted, fontSize: 14, lineHeight: 1.5, margin: '12px 2px 0' }}>
        {props.why}
      </p>
    </section>
  );
}

function FooterBar(props: { items: string[] }) {
  return (
    <div
      style={{
        background: links.footBg,
        border: `1px solid ${links.footBorder}`,
        borderRadius: 10,
        padding: '14px 18px',
        display: 'flex',
        justifyContent: 'space-between',
        gap: 16,
        flexWrap: 'wrap',
        fontSize: 14,
      }}
    >
      {props.items.map((item) => (
        <span key={item}>{item}</span>
      ))}
      <a
        href={feedbackUrl}
        style={{ color: links.fire, fontWeight: 800, textDecoration: 'none' }}
      >
        Tell Us What To Build Next →
      </a>
    </div>
  );
}

function FeedbackLinksMock() {
  return (
    <div
      style={{
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        background: links.cream,
        color: links.ink,
        padding: '28px 18px 40px',
        minHeight: '100vh',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: '.16em',
            color: links.kicker,
            textTransform: 'uppercase',
            marginBottom: 10,
          }}
        >
          One-And-Done Matching · Either Side Hunts, Neither Is Prey
        </div>
        <h1 style={{ fontSize: 30, margin: '0 0 6px' }}>Tell Us What To Build Next — Everywhere</h1>
        <p style={{ color: links.muted, lineHeight: 1.5, margin: '0 0 22px' }}>
          One consistent <b>Feedback</b> link on each site, same words, same place in the
          nav/footer pattern each site already uses. Every link goes to{' '}
          <a href={feedbackUrl} style={{ color: links.fire, fontWeight: 700 }}>
            feedback.jobhunter07.com
          </a>
          .
        </p>

        <LinkCard
          site="Root · jobhunter07.com — header nav"
          why="Front door gets it in the main nav, underlined like the board's active tab."
        >
          <div
            style={{
              background: links.headerSage,
              borderBottom: `4px solid ${links.amber}`,
              borderRadius: 10,
              color: '#fff',
              padding: '14px 18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ fontWeight: 800 }}>
              JobHunter07
              <small
                style={{
                  display: 'block',
                  fontSize: 9,
                  letterSpacing: '.18em',
                  opacity: 0.85,
                  marginTop: 2,
                }}
              >
                JOBHUNTER07.COM
              </small>
            </div>
            <nav style={{ display: 'flex', gap: 18, flexWrap: 'wrap', fontSize: 14 }}>
              <span style={{ opacity: 0.92 }}>Hunt</span>
              <span style={{ opacity: 0.92 }}>Bounty</span>
              <span style={{ opacity: 0.92 }}>Blog</span>
              <a
                href={feedbackUrl}
                style={{
                  color: '#fff',
                  fontWeight: 800,
                  textDecoration: 'none',
                  boxShadow: `0 3px 0 ${links.amber}`,
                  paddingBottom: 3,
                }}
              >
                Feedback
              </a>
            </nav>
          </div>
        </LinkCard>

        <LinkCard
          site="Hunt · hunt.jobhunter07.com — footer"
          why="Footer, not the wizard — never interrupts the one-thing-per-screen flow."
        >
          <FooterBar items={['Seekers free forever', 'Slack', 'Blog']} />
        </LinkCard>

        <LinkCard
          site="Bounty · bounty.jobhunter07.com — footer"
          why="Same footer treatment as Hunt. No coin wording, nothing else changes."
        >
          <FooterBar items={['Talent Hunters', 'Slack', 'Blog']} />
        </LinkCard>

        <LinkCard
          site="Blog · blog.jobhunter07.com — footer"
          why="Sits beside Roadmap, where readers already look for what's next."
        >
          <FooterBar items={['Release Notes', 'Roadmap', 'Slack']} />
        </LinkCard>

        <div
          style={{
            background: links.noteBg,
            border: `1px solid ${links.footBorder}`,
            borderRadius: 16,
            padding: '18px 20px',
            lineHeight: 1.55,
            fontSize: 14.5,
          }}
        >
          <b>Feedback Links Rules:</b> every link points to https://feedback.jobhunter07.com/.
          Root header nav says “Feedback” with the amber underline; Hunt, Bounty, and blog footers
          say “Tell Us What To Build Next →” in burnt orange. Hunt is footer only — never inside
          the wizard. Blog sits beside Roadmap. No coin wording on Bounty. Proper process per
          repo: OpenSpec update → Playwright test → deploy → E2E live on each site, Brian&rsquo;s
          iPad check named separately.
        </div>
      </div>
    </div>
  );
}

export const FeedbackLinks: StoryObj<typeof meta> = {
  name: 'Feedback Links',
  parameters: { layout: 'fullscreen' },
  render: () => <FeedbackLinksMock />,
};
