import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';

/**
 * Mock for MAIN-05 consent banner (Brian Dec 31, 2026): granular opt-in
 * before GA4/Clarity load on every public site with trackers (root,
 * hunt, bounty, blog). Analytics vs session recording are separate
 * toggles, both off by default; Decline All / Save Choices / Accept All
 * are equal 48px targets. Sage #446B54, burnt-orange focus ring, DM
 * Sans body, Title Case heading, no emoji icons. Shipped markup/CSS in
 * each site's consent module mirrors this story.
 */
const meta = {
  title: 'Shared/ConsentBanner',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const css = `
.cb-page{font-family:"DM Sans",system-ui,sans-serif;background:#F5F7F6;color:#18261E;min-height:100vh;padding:32px 16px 420px}
.cb-page.dark{background:#14201A;color:#F5F7F6}
.cb{position:fixed;left:16px;right:16px;bottom:16px;max-width:640px;margin:0 auto;background:#fff;color:#18261E;
border:2px solid #C9DCCF;border-top:6px solid #446B54;border-radius:16px;padding:20px 22px;
box-shadow:0 12px 40px rgba(24,38,30,.25);font-size:16px;line-height:1.5}
.cb h2{font-family:Georgia,"DM Serif Display",serif;font-size:24px;line-height:1.25;margin:0 0 8px}
.cb p{margin:0 0 12px}
.cb label{display:flex;gap:12px;align-items:flex-start;min-height:48px;padding:10px 12px;border:1px solid #C9DCCF;border-radius:12px;margin:0 0 10px;cursor:pointer}
.cb input[type=checkbox]{width:24px;height:24px;min-width:24px;margin-top:2px;accent-color:#446B54}
.cb .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.cb button{flex:1 1 150px;min-height:48px;border-radius:12px;border:2px solid #446B54;background:#fff;color:#18261E;font:inherit;font-weight:700;cursor:pointer;padding:10px 14px}
.cb button.accept{background:#446B54;color:#fff}
.cb button:focus-visible,.cb input:focus-visible{outline:3px solid #C75109;outline-offset:2px}
.cb .note{font-size:14px;color:#5B6B62;margin:10px 0 0}
.cb a{color:#446B54;font-weight:700}
.dark .cb{background:#18261E;color:#F5F7F6;border-color:#446B54}
.dark .cb label{border-color:#446B54}
.dark .cb button{background:#18261E;color:#F5F7F6}
.dark .cb button.accept{background:#7FB08F;color:#18261E;border-color:#7FB08F}
.dark .cb .note{color:#C9DCCF}
.dark .cb a{color:#A8CDB4}
`;

function ConsentBanner({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? 'cb-page dark' : 'cb-page'}>
      <style>{css}</style>
      <p>Page content stays usable behind the banner. Footer carries a Privacy Choices link to reopen it.</p>
      <div className="cb" role="dialog" aria-labelledby="cb-title">
        <h2 id="cb-title">Your Privacy, Your Choice</h2>
        <p>
          Job hunting is sensitive, so nothing tracks you here until you say so. Analytics and
          session recording stay off unless you turn them on. We only ever send an internal ID
          and labels like site and signed-in status — never your name or email.{' '}
          <a href="https://jobhunter07.com/privacy">Read The Privacy Policy</a>
        </p>
        <label>
          <input type="checkbox" />
          <span><strong>Analytics</strong><br />Google Analytics counts visits and clicks so we can see which pages help.</span>
        </label>
        <label>
          <input type="checkbox" />
          <span><strong>Session Recording</strong><br />Microsoft Clarity records how pages are used so we can find broken screens. Inputs are masked.</span>
        </label>
        <div className="actions">
          <button type="button">Decline All</button>
          <button type="button">Save Choices</button>
          <button type="button" className="accept">Accept All</button>
        </div>
        <p className="note">
          Change your mind any time from the Privacy Choices link in the footer. Turning a
          category off stops it from the next page load.
        </p>
      </div>
    </div>
  );
}

export const Light: Story = { render: () => <ConsentBanner /> };
export const Dark: Story = { render: () => <ConsentBanner dark /> };
