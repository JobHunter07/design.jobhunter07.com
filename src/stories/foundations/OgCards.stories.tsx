import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const SITES = [
  ["Root", "og-root-v2.png", "Either Side Hunts. Neither Is Prey."],
  ["Hunt", "og-hunt-v2.png", "Jobs With Pay, Skills & Process Up Front"],
  ["Bounty", "og-bounty-v2.png", "Hire Without Resume Spam."],
  ["Blog", "og-blog-v2.png", "Hiring Is Broken. We Write The Fix."],
  ["Themes", "og-themes-v2.png", "Your Hunt, Your Theme."],
  ["Support", "og-support-v2.png", "Real Support, 48-Hour Clock."],
  ["Admin", "og-admin-v2.png", "Mission Control."],
  ["Design", "og-design-v2.png", "One System, Every Site."],
] as const;

function OgCards() {
  return (
    <main style={{ fontFamily: "'DM Sans',sans-serif", padding: 32, background: "#F5F7F6" }}>
      <h1 style={{ fontFamily: "'DM Serif Display',serif" }}>OG / Twitter Cards</h1>
      <p>1200×630, code-generated, versioned filenames for X cache-busting. Shown full-size and at X timeline width (504px).</p>
      <p>
        X caches cards ~7 days keyed to canonical og:url — UTMs do not bust it, and there is no force-refresh.
        To share a new card immediately, tweet a never-seen path with its own og:url (e.g. jobhunter07.com/share/)
        plus a versioned image (og-*-vN.png). Full pattern: DESIGN.md §6.
      </p>
      {SITES.map(([name, file, alt]) => (
        <section key={file} style={{ marginBottom: 48 }}>
          <h2>{name}</h2>
          <img src={`/og/${file}`} alt={alt} width={1200} height={630} style={{ maxWidth: "100%", height: "auto", borderRadius: 16 }} />
          <div style={{ display: "flex", gap: 24, marginTop: 16, flexWrap: "wrap" }}>
            <figure>
              <img src={`/og/${file}`} alt={alt} width={504} height={265} style={{ borderRadius: 16 }} />
              <figcaption>X Timeline 504px</figcaption>
            </figure>
            <figure>
              <img src={`/og/${file}`} alt={alt} width={320} height={168} style={{ borderRadius: 12 }} />
              <figcaption>Phone 320px</figcaption>
            </figure>
          </div>
        </section>
      ))}
    </main>
  );
}

const meta: Meta = { title: "Foundations/OG Cards", component: OgCards };
export default meta;
type Story = StoryObj;
export const AllSites: Story = {};
