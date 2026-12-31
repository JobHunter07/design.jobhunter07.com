import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';

/**
 * Mock for jobhunter07.com/refund (MAIN-06 + BLOG-17, root repo issue #29).
 * Mirrors the shipped legal-page pattern (/privacy, /terms): white header
 * band, compass + wordmark, 760px wrap, Georgia serif on #F5F7F6, sage
 * links, burnt-orange subline, Title Case headings, footer link row.
 * Copy states verified terms only; Supporter/paid-period/timing gaps are
 * Brian's call and are not invented here.
 */
const meta = {
  title: 'Landing/RefundPolicy',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const css = `
.rp{font-family:Georgia,'Times New Roman',serif;color:#18261E;background:#F5F7F6;line-height:1.6}
.rp .wrap{max-width:760px;margin:0 auto;padding:24px}
.rp header{background:#fff;border-bottom:3px solid #C9DCCF}
.rp .head{display:flex;align-items:center;gap:12px;max-width:760px;margin:0 auto;padding:12px 24px}
.rp .mark{width:44px;height:44px;border-radius:12px;background:#18261E;color:#F5F7F6;display:flex;align-items:center;justify-content:center;font-size:22px}
.rp .wordmark{font-size:24px}
.rp .sub{display:block;font-family:Arial,sans-serif;font-size:12px;font-weight:700;color:#C75109;letter-spacing:1.6px;text-transform:uppercase}
.rp h1{font-size:36px;margin:32px 0 8px}
.rp h2{font-size:24px;margin:28px 0 6px}
.rp p,.rp li{font-size:17px}
.rp a{color:#446B54}
.rp .updated{color:#5B6B62;font-family:Arial,sans-serif;font-size:15px}
.rp footer{background:#fff;border-top:3px solid #C9DCCF;margin-top:48px;padding:24px 0;font-family:Arial,sans-serif}
.rp footer a{color:#18261E;font-weight:700;text-decoration:none;margin-right:20px;min-height:48px;display:inline-flex;align-items:center}
.rp.dark{color:#E8EFEA;background:#14201A}
.rp.dark header,.rp.dark footer{background:#1C2B22;border-color:#2E4A3A}
.rp.dark a{color:#9CC5AC}
.rp.dark footer a{color:#E8EFEA}
.rp.dark .updated{color:#A9BBAF}
`;

function RefundPolicy({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? 'rp dark' : 'rp'}>
      <style>{css}</style>
      <header>
        <div className="head">
          <div className="mark" aria-hidden="true">◎</div>
          <div className="wordmark">
            JobHunter07<span className="sub">One-and-Done Matching</span>
          </div>
        </div>
      </header>
      <main className="wrap">
        <h1>Refund Policy</h1>
        <p className="updated">Last updated December 31, 2026. Plain language, no surprises.</p>
        <h2>Seekers Are Free Forever</h2>
        <p>Job seekers use JobHunter07 free forever, so there is never a seeker charge to refund. We never charge people who are looking for work.</p>
        <h2>Verified Honest-Hiring Badge</h2>
        <p>The badge is $399 a year, and it is earned, never bought: the fee starts verification and covers the one-year licence if you pass. If you fail verification and cannot fix the gaps within 30 days, we refund you in full and no badge is issued.</p>
        <p>If you pass and later lose the badge for cause — repeated ghosting, postings without real pay, bait-and-switch offers, or ignoring a fix notice — the licence fee is not refunded on revocation. The refund protects employers who honestly fail verification, not employers who pass and then stop.</p>
        <h2>Founding Members</h2>
        <p>Founding Membership starts with a 7-day free trial, card required. Cancel before day 7 and you pay nothing. After the trial you can cancel anytime and keep access through the period you paid for.</p>
        <h2>How To Ask</h2>
        <p>Start at Support or email brian@jobhunter07.com — email preferred, no phone number needed — and a named human gives a first reply within 48 hours.</p>
      </main>
      <footer>
        <div className="wrap">
          <a href="https://jobhunter07.com/">Home</a>
          <a href="https://hunt.jobhunter07.com">Hunt</a>
          <a href="https://bounty.jobhunter07.com">Bounty</a>
          <a href="https://support.jobhunter07.com/">Support</a>
          <a href="https://jobhunter07.com/privacy">Privacy Policy</a>
          <a href="https://jobhunter07.com/terms">Terms</a>
          <a href="https://jobhunter07.com/refund">Refund Policy</a>
          <p>Built by Brian Davis, After His Own Long Job Hunts. #JobHunter07</p>
        </div>
      </footer>
    </div>
  );
}

export const Light: Story = { render: () => <RefundPolicy /> };
export const Dark: Story = { render: () => <RefundPolicy dark /> };
