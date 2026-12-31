import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import React from 'react';

// Blog > New Year Hero 2027 — animated hero treatment for the Dec 31, 2026
// post "Happy New Year: Looking Forward To 2027"
// (blog.jobhunter07.com/posts/new-year-looking-forward-to-2027/).
// Deep-green night sky, gold / burnt-orange fireworks, compass needle sweep,
// 2027 reveal, and the standing strip. The Reduced Motion story forces the
// static end-state; the animated story also honours
// prefers-reduced-motion in CSS, so production can reuse this treatment as-is.

const css = `
.ny27{position:relative;overflow:hidden;border-radius:24px;color:#fdf6e3;
  font-family:'DM Sans',system-ui,sans-serif;text-align:center;
  background:radial-gradient(120% 90% at 50% 0%,#14532d 0%,#0d3b2a 45%,#06231a 100%);
  padding:56px 24px 0;box-shadow:0 24px 60px rgba(6,35,26,.45)}
.ny27 .stars{position:absolute;inset:0;opacity:.8;
  background-image:radial-gradient(2px 2px at 12% 22%,#fff8 50%,transparent 51%),
  radial-gradient(1.5px 1.5px at 32% 12%,#fff9 50%,transparent 51%),
  radial-gradient(2px 2px at 58% 18%,#fff7 50%,transparent 51%),
  radial-gradient(1.5px 1.5px at 78% 10%,#fff9 50%,transparent 51%),
  radial-gradient(2px 2px at 90% 30%,#fff8 50%,transparent 51%),
  radial-gradient(1.5px 1.5px at 45% 34%,#fff6 50%,transparent 51%),
  radial-gradient(1.5px 1.5px at 68% 38%,#fff7 50%,transparent 51%),
  radial-gradient(2px 2px at 22% 44%,#fff6 50%,transparent 51%)}
.ny27 .burst{position:absolute;width:220px;height:220px;border-radius:50%;opacity:.95;
  animation:ny27-pop 2.8s ease-out infinite}
.ny27 .burst.gold{top:-40px;left:4%;
  background:repeating-conic-gradient(from 0deg,#f2c14e 0 3deg,transparent 3deg 18deg);
  -webkit-mask:radial-gradient(circle,transparent 18%,#000 19%,#000 62%,transparent 72%);
  mask:radial-gradient(circle,transparent 18%,#000 19%,#000 62%,transparent 72%)}
.ny27 .burst.fire{top:-24px;right:4%;width:180px;height:180px;animation-delay:1.1s;
  background:repeating-conic-gradient(from 9deg,#e86a2a 0 3deg,transparent 3deg 18deg);
  -webkit-mask:radial-gradient(circle,transparent 18%,#000 19%,#000 62%,transparent 72%);
  mask:radial-gradient(circle,transparent 18%,#000 19%,#000 62%,transparent 72%)}
.ny27 .burst.small{top:34%;left:12%;width:110px;height:110px;animation-delay:1.9s;
  background:repeating-conic-gradient(from 4deg,#fdf6e3 0 3deg,transparent 3deg 24deg);
  -webkit-mask:radial-gradient(circle,transparent 20%,#000 21%,#000 60%,transparent 70%);
  mask:radial-gradient(circle,transparent 20%,#000 21%,#000 60%,transparent 70%)}
@keyframes ny27-pop{0%{transform:scale(.25);opacity:0}35%{opacity:1}
  100%{transform:scale(1.15);opacity:.15}}
.ny27 .compass{position:relative;width:104px;height:104px;margin:0 auto 10px;
  border:3px solid #f2c14e;border-radius:50%;
  background:radial-gradient(circle,#0d3b2acc 0 62%,#06231acc 100%)}
.ny27 .compass::before,.ny27 .compass::after{content:'';position:absolute;inset:8px;
  border:1px solid #f2c14e66;border-radius:50%}
.ny27 .needle{position:absolute;left:50%;top:50%;width:0;height:0;
  transform-origin:0 0;animation:ny27-sweep 3.2s cubic-bezier(.2,.8,.25,1) both}
.ny27 .needle::before{content:'';position:absolute;left:-7px;top:-42px;
  border-left:7px solid transparent;border-right:7px solid transparent;
  border-bottom:44px solid #e86a2a}
.ny27 .needle::after{content:'';position:absolute;left:-7px;top:2px;
  border-left:7px solid transparent;border-right:7px solid transparent;
  border-top:34px solid #fdf6e3}
@keyframes ny27-sweep{0%{transform:rotate(-140deg)}55%{transform:rotate(38deg)}
  75%{transform:rotate(-12deg)}100%{transform:rotate(24deg)}}
.ny27 .kicker{position:relative;letter-spacing:.32em;text-transform:uppercase;
  font-size:13px;font-weight:700;color:#f2c14e;margin:0 0 6px}
.ny27 h1{position:relative;font-family:'DM Serif Display',Georgia,serif;font-weight:400;
  font-size:clamp(34px,6vw,58px);line-height:1.05;margin:0}
.ny27 .year{position:relative;display:block;font-family:'DM Serif Display',Georgia,serif;
  font-size:clamp(72px,14vw,150px);line-height:1;color:#f2c14e;
  text-shadow:0 0 34px rgba(242,193,78,.55),0 6px 0 rgba(232,106,42,.35);
  animation:ny27-reveal 1.6s .5s cubic-bezier(.2,.9,.25,1) both}
@keyframes ny27-reveal{0%{opacity:0;transform:translateY(34px) scale(.82);letter-spacing:.28em}
  100%{opacity:1;transform:none;letter-spacing:.02em}}
.ny27 .sub{position:relative;font-size:clamp(15px,2.4vw,19px);color:#e8f3e4;
  max-width:560px;margin:10px auto 34px}
.ny27 .strip{position:relative;margin:0 -24px;padding:14px 16px;
  background:linear-gradient(90deg,#e86a2a,#c94f16);color:#fff7ea;
  font-weight:700;font-size:clamp(13px,2.2vw,16px);letter-spacing:.04em}
.ny27-static .burst,.ny27-static .needle,.ny27-static .year{animation:none!important}
.ny27-static .burst{opacity:.85;transform:scale(1)}
@media (prefers-reduced-motion: reduce){
  .ny27 .burst,.ny27 .needle,.ny27 .year{animation:none!important}
  .ny27 .burst{opacity:.85;transform:scale(1)}
}
`;

export function NewYearHero2027({ reducedMotion = false }: { reducedMotion?: boolean }) {
  return (
    <section className={reducedMotion ? 'ny27 ny27-static' : 'ny27'} aria-label="Happy New Year 2027 hero">
      <style>{css}</style>
      <div className="stars" aria-hidden="true" />
      <div className="burst gold" aria-hidden="true" />
      <div className="burst fire" aria-hidden="true" />
      <div className="burst small" aria-hidden="true" />
      <div className="compass" aria-hidden="true"><div className="needle" /></div>
      <p className="kicker">Happy New Year</p>
      <h1>Looking Forward To</h1>
      <span className="year">2027</span>
      <p className="sub">Seven days of building, then we hunt — either side, one match at a time.</p>
      <p className="strip">Seekers free forever • Either side hunts, neither is prey</p>
    </section>
  );
}

const meta = {
  title: 'Blog/New Year Hero 2027',
  component: NewYearHero2027,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof NewYearHero2027>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Animated: Story = { render: () => <NewYearHero2027 /> };
export const ReducedMotionStatic: Story = {
  name: 'Reduced Motion (Static)',
  render: () => <NewYearHero2027 reducedMotion />,
};
export const Phone: Story = {
  render: () => (
    <div style={{ maxWidth: 390, margin: '0 auto' }}>
      <NewYearHero2027 />
    </div>
  ),
};
