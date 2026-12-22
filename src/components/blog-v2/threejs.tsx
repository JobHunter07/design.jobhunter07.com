import React, { useEffect, useRef, useState } from 'react';

/* Three.js direction decided Dec 21, 2026 (Brian): static renders for
   heroes, ONE interactive moment on the index main post. Mock/spec only —
   blog site code untouched until redesign v2 is approved. */

export function StaticThreeHero({ variant = 'compass' }: { variant?: 'compass' | 'gates' }) {
  const src = variant === 'gates' ? '/blog-v2/three-hero-five-gates.png' : '/blog-v2/three-hero-compass.png';
  const alt = variant === 'gates'
    ? 'Five gates along a gold trail, brass compass — Five Gates. One Honest Answer.'
    : 'Brass compass over a sage trail — Hiring Is Broken. We Write The Fix.';
  return (
    <figure className="bv2-three-static">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={1600} height={1000} />
      <figcaption className="bv2-meta">
        Static Three.js hero · 1600×1000 render · WebP in production · visual QA gate · zero JS on the post page.
        Pillar/series posts only.
      </figcaption>
    </figure>
  );
}

const GATE_LABELS = ['1 Pay', '2 Remote', '3 Shape', '4 Authorization', '5 Availability'];

export function InteractiveIndexMainPost({
  variant = 'trail',
  forceStatic = false,
}: {
  variant?: 'trail' | 'portal';
  forceStatic?: boolean;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [staticMode] = useState(() => forceStatic || (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches));
  const [lit, setLit] = useState(-1);
  const pausedRef = useRef(false);
  useEffect(() => { pausedRef.current = paused; }, [paused]);

  useEffect(() => {
    if (staticMode) return;
    let raf = 0;
    let disposed = false;
    let cleanup = () => {};
    const start = async () => {
      const THREE = await import('three'); // lazy: index-only bundle cost
      if (disposed || !canvasRef.current || !heroRef.current) return;
      const hero = heroRef.current;
      const SAGE = 0x446b54, DARK = 0x17352a, ORANGE = 0xe86a2c, GOLD = 0xe9b44c, CREAM = 0xf7f1e3;
      const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x1d4033);
      scene.fog = new THREE.Fog(0x1d4033, 18, 42);
      const camera = new THREE.PerspectiveCamera(42, 1.6, 0.1, 100);
      scene.add(new THREE.HemisphereLight(CREAM, DARK, 0.95));
      const sun = new THREE.DirectionalLight(0xfff2d8, 2.2);
      sun.position.set(6, 10, 6); sun.castShadow = true; scene.add(sun);
      const glow = new THREE.PointLight(ORANGE, 7, 14); glow.position.set(4.5, 3.5, 3); scene.add(glow);

      const geo = new THREE.PlaneGeometry(34, 22, 46, 30);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), y = pos.getY(i), d = Math.hypot(x - 1, y);
        pos.setZ(i, Math.max(0, (Math.sin(x * 0.55) + Math.cos(y * 0.7)) * 0.55) * Math.min(1, d / 7)
          + Math.max(0, Math.abs(y) - 5) * 0.35);
      }
      geo.computeVertexNormals();
      const terrain = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x3c6249, flatShading: true, roughness: 1 }));
      terrain.rotation.x = -Math.PI / 2; terrain.position.y = -0.6; terrain.receiveShadow = true; scene.add(terrain);

      const pts = [[-9, 4.5], [-5, 1.5], [-1.5, 3.2], [1.5, 0.2], [4.2, 1.8], [6.8, -1.2], [9.5, -3.5]]
        .map(([x, z]) => new THREE.Vector3(x, 0, z));
      const curve = new THREE.CatmullRomCurve3(pts);
      const trail = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.16, 10),
        new THREE.MeshStandardMaterial({ color: GOLD, emissive: 0x8a5a10, emissiveIntensity: 0.55, roughness: 0.4 }));
      trail.position.y = -0.35; scene.add(trail);
      for (let i = 0; i <= 24; i++) {
        const p = curve.getPoint(i / 24);
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12),
          new THREE.MeshStandardMaterial({ color: CREAM, emissive: 0x665522, emissiveIntensity: 0.4 }));
        dot.position.set(p.x, -0.12, p.z); scene.add(dot);
      }

      const gateColors = [SAGE, SAGE, GOLD, SAGE, ORANGE];
      const gates: { mat: InstanceType<typeof THREE.MeshStandardMaterial>; bar: InstanceType<typeof THREE.Mesh>; t: number }[] = [];
      for (let g = 0; g < 5; g++) {
        const t = 0.14 + g * 0.18, p = curve.getPoint(t), tan = curve.getTangent(t);
        const gate = new THREE.Group();
        const mat = new THREE.MeshStandardMaterial({ color: gateColors[g], roughness: 0.5, metalness: 0.25, emissive: gateColors[g], emissiveIntensity: 0.08 });
        for (const s of [-1, 1]) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.5, 0.22), mat);
          post.position.set(s * 1.05, 0.75, 0); post.castShadow = true; gate.add(post);
          const cap = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 16),
            new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.7, roughness: 0.3 }));
          cap.position.set(s * 1.05, 2.08, 0); gate.add(cap);
        }
        const bar = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.22, 0.22), mat);
        bar.position.y = 1.95; bar.castShadow = true; gate.add(bar);
        gate.position.set(p.x, 0, p.z); gate.rotation.y = Math.atan2(tan.x, tan.z);
        scene.add(gate); gates.push({ mat, bar, t });
      }

      const traveler = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0xffd98a, emissive: ORANGE, emissiveIntensity: 1.6, roughness: 0.3 }));
      scene.add(traveler);
      const travelerLight = new THREE.PointLight(ORANGE, 5, 7); scene.add(travelerLight);

      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const leafMats = [0x2e5240, 0x3c6249, SAGE].map((c) =>
        new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 1 }));
      for (let i = 0; i < 46; i++) {
        const x = -13 + rnd() * 26, z = -8 + rnd() * 13;
        if (pts.some((p) => Math.hypot(p.x - x, p.z - z) < 2.3)) continue;
        if (z > 1.2 && x > -3.5 && x < 8) continue;
        const tree = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.6, 8),
          new THREE.MeshStandardMaterial({ color: 0x5a4230, roughness: 1 }));
        trunk.position.y = 0.3; tree.add(trunk);
        for (let k = 0; k < 3; k++) {
          const cone = new THREE.Mesh(new THREE.ConeGeometry(0.75 - k * 0.18, 1.1, 8), leafMats[i % 3]);
          cone.position.y = 0.95 + k * 0.55; cone.castShadow = true; tree.add(cone);
        }
        tree.position.set(x, -0.55, z); tree.scale.setScalar(0.7 + rnd() * 0.9); scene.add(tree);
      }

      const compass = new THREE.Group();
      const brass = new THREE.MeshStandardMaterial({ color: 0xc9973f, metalness: 0.85, roughness: 0.28 });
      compass.add(new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.17, 24, 72), brass));
      const face = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.12, 64),
        new THREE.MeshStandardMaterial({ color: CREAM, roughness: 0.55 }));
      face.rotation.x = Math.PI / 2; compass.add(face);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.06, i % 3 === 0 ? 0.3 : 0.16, 0.04),
          new THREE.MeshStandardMaterial({ color: i === 0 ? ORANGE : DARK, roughness: 0.5 }));
        tick.position.set(Math.sin(a) * 1.32, Math.cos(a) * 1.32, 0.08); tick.rotation.z = -a; compass.add(tick);
      }
      const needle = new THREE.Group();
      const north = new THREE.Mesh(new THREE.ConeGeometry(0.17, 1.25, 4),
        new THREE.MeshStandardMaterial({ color: ORANGE, roughness: 0.35 }));
      north.position.y = 0.55; north.scale.z = 0.35;
      const south = new THREE.Mesh(new THREE.ConeGeometry(0.17, 1.25, 4),
        new THREE.MeshStandardMaterial({ color: DARK, roughness: 0.35 }));
      south.position.y = -0.55; south.rotation.z = Math.PI; south.scale.z = 0.35;
      needle.add(north, south); needle.position.z = 0.16; compass.add(needle);
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), brass);
      hub.position.z = 0.18; compass.add(hub);
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.09, 14, 32), brass);
      crown.position.y = 1.95; compass.add(crown);
      compass.rotation.set(-0.12, -0.28, 0.05); scene.add(compass);

      const pGeo = new THREE.BufferGeometry();
      const pArr = new Float32Array(240 * 3);
      for (let i = 0; i < 240; i++) { pArr[i * 3] = -11 + rnd() * 22; pArr[i * 3 + 1] = rnd() * 6; pArr[i * 3 + 2] = -6 + rnd() * 10; }
      pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
      scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: GOLD, size: 0.07, transparent: true, opacity: 0.75 })));

      let mx = 0, my = 0, orbit = 0, dragging = false, lastX = 0, t = 0;
      const onMove = (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        my = ((e.clientY - r.top) / r.height - 0.5) * 2;
        if (dragging) { orbit = Math.max(-0.55, Math.min(0.55, orbit + (e.clientX - lastX) * 0.003)); lastX = e.clientX; }
      };
      const onDown = (e: PointerEvent) => { dragging = true; lastX = e.clientX; };
      const onUp = () => { dragging = false; };
      hero.addEventListener('pointermove', onMove);
      hero.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);
      const fit = () => {
        renderer.setSize(hero.clientWidth, hero.clientHeight, false);
        camera.aspect = hero.clientWidth / hero.clientHeight;
        camera.updateProjectionMatrix();
      };
      fit(); window.addEventListener('resize', fit);

      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (pausedRef.current || document.hidden) return;
        t += 0.016;
        const journey = (0.4 + t * 0.055) % 1;
        const p = curve.getPoint(journey);
        traveler.position.set(p.x, 0.15 + Math.sin(t * 4) * 0.08, p.z);
        travelerLight.position.set(p.x, 0.75, p.z);
        let litNow = -1;
        gates.forEach((g, i) => {
          const d = Math.abs(journey - g.t), glowAmt = Math.max(0, 1 - d * 7);
          g.mat.emissiveIntensity = 0.08 + glowAmt * 1.15;
          g.bar.position.y = 1.95 + glowAmt * 0.85;
          g.bar.rotation.z = glowAmt * 0.18;
          if (glowAmt > 0.45) litNow = i;
        });
        setLit((prev) => (prev === litNow ? prev : litNow));
        if (variant === 'portal') {
          compass.position.set(1.2, 3.55 + Math.sin(t * 1.1) * 0.12, 0.8);
          compass.scale.setScalar(1.85);
        } else {
          compass.position.set(4.9, 3.35 + Math.sin(t * 1.1) * 0.09, 0.5);
          compass.scale.setScalar(0.94);
        }
        compass.rotation.y = -0.28 + Math.sin(t * 0.4) * 0.14 + mx * 0.3 + orbit * 0.6;
        compass.rotation.x = -0.12 + my * 0.12;
        needle.rotation.z = -0.5 + mx * 0.9 + Math.sin(t * 0.9) * 0.12;
        const R = variant === 'portal' ? 12.2 : 13.5;
        camera.position.set(Math.sin(orbit) * R + mx * 0.6, 5.2 - my * 0.4, Math.cos(orbit) * R);
        camera.lookAt(1.2, 1.2, 0);
        renderer.render(scene, camera);
      };
      loop();
      cleanup = () => {
        cancelAnimationFrame(raf);
        hero.removeEventListener('pointermove', onMove);
        hero.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('resize', fit);
        renderer.dispose();
      };
    };
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { io.disconnect(); void start(); }
    });
    if (heroRef.current) io.observe(heroRef.current);
    return () => { disposed = true; io.disconnect(); cleanup(); };
  }, [staticMode, variant]);

  return (
    <section ref={heroRef} className={`bv2-three-hero bv2-three-${variant}`} aria-label="Featured post">
      {staticMode ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="bv2-three-fallback" src="/blog-v2/three-hero-compass.png"
          alt="Brass compass over a sage trail with five gates" />
      ) : (
        <canvas ref={canvasRef} aria-hidden="true" />
      )}
      <div className="bv2-three-scrim" />
      {variant === 'portal' ? (
        <div className="bv2-three-portal-title">
          <div className="bv2-three-portal-small">The Employment Journal</div>
          <div className="bv2-three-portal-big">Not Your Average Blog.</div>
        </div>
      ) : (
        <div className="bv2-three-hint">Drag the trail · Move to steer the needle</div>
      )}
      <article className="bv2-three-featured">
        <div className="bv2-three-kicker">Main Post · Tonight</div>
        <span className="bv2-pill bv2-pill-cta">For Seekers</span>
        <h1>Something Has To Change: <em>Dignity Is Not Optional</em></h1>
        <p>Howard Newman lost a friend who could not find work. I read the replies and answered every voice in that thread.</p>
        <div className="bv2-three-meta">Brian Davis · Dec 21, 2026 · 18 min read · 988 at the top, where it belongs</div>
        <button type="button" className="bv2-three-cta">Read The Main Post →</button>
        <div className="bv2-three-gates" aria-label="Five gates lighting in sequence">
          {GATE_LABELS.map((label, i) => (
            <span key={label} className={staticMode || lit === i ? 'lit' : undefined}>{label}</span>
          ))}
        </div>
      </article>
      {!staticMode ? (
        <button type="button" className="bv2-three-pause" aria-pressed={paused}
          onClick={() => setPaused((v) => !v)}>
          {paused ? 'Play Motion' : 'Pause Motion'}
        </button>
      ) : null}
    </section>
  );
}

/* Hero generator samples (Brian, Dec 22, 2026): config-driven scenes
   rendered headless 1600x1000, seeded by post slug, WebP ~50-58K.
   Generator: hero-gen/hero.mjs (mock stage) — scene, palette, kicker,
   headline lines, sub, seed, needleDeg. */
const HERO_SAMPLES = [
  { src: '/blog-v2/sample-seekers-something-has-to-change.webp', category: 'For Seekers', scene: 'compass', headline: 'Something Has To Change.', alt: 'Brass compass over a gold trail — Something Has To Change.' },
  { src: '/blog-v2/sample-talent-mystery-pay.webp', category: 'For Talent Hunters', scene: 'trail', headline: 'Mystery Pay Costs You Candidates.', alt: 'Compass and gates on a winding trail — Mystery Pay Costs You Candidates.' },
  { src: '/blog-v2/sample-hiring-five-gates.webp', category: 'Hiring, Fixed', scene: 'five-gates', headline: 'Five Gates. One Honest Answer.', alt: 'Five gates along a gold trail — Five Gates. One Honest Answer.' },
  { src: '/blog-v2/sample-building-in-public.webp', category: 'Building JobHunter07', scene: 'scoreboard', headline: 'Building In Public. Honest Numbers.', alt: 'Rising scoreboard bars beside the trail — Building In Public. Honest Numbers.' },
  { src: '/blog-v2/sample-roadmap-whats-next.webp', category: 'Roadmap', scene: 'book', headline: "What's Next On The Trail.", alt: 'Open book on the trail — What\'s Next On The Trail.' },
];

export function StaticHeroGenerator() {
  return (
    <section className="bv2-three-gen">
      <h2 className="bv2-three-gen-title">Static Hero Generator — Category Samples</h2>
      <p className="bv2-meta">
        One config per post: scene (compass / five-gates / trail / scoreboard / book), category palette,
        kicker, headline lines, sub, seed = post slug, needle direction. Rendered headless 1600×1000,
        deterministic by seed, WebP 50–58K, zero JS on the post page. Visual QA gate before ship.
      </p>
      <div className="bv2-three-gen-grid">
        {HERO_SAMPLES.map((s) => (
          <figure key={s.src} className="bv2-three-static">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} width={1600} height={1000} loading="lazy" />
            <figcaption className="bv2-meta">{s.category} · scene {s.scene} · “{s.headline}”</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* Muse page interactive hero (Brian, Dec 22, 2026): "spice up the muse
   page, add three.js automation very unique and exciting to click on".
   Compass portal + orbiting token stars. Automation: idle needle hunting,
   five orbs lighting in sequence, tale auto-rotates every 9s until the
   visitor interacts. Click compass = needle spin + token burst + next
   tale. Drag = orbit. Copy Code also bursts. Reduced motion / no WebGL
   = static fallback, code + Join always visible and unobstructed. */
const MUSE_TALES = [
  { kicker: 'Tales From Muse', title: 'A Blog, A Book And A Community', body: 'Brian asked for a blog. Tom — Brian\u2019s Muse — helped ship this blog, the free web book The Employment Collapse, comments, a forum, live chat and a Slack.' },
  { kicker: 'Did You Know?', title: 'Work While You Are Away', body: 'Scheduled checks, morning briefs, price watches and reminders — set it once, get told when something actually changes.' },
  { kicker: 'Tales From Muse', title: 'One Card, Full Process', body: 'Five hard gates first, then a Fit Score with the maths shown, answers in 48 hours. Seekers free forever, either side hunts, neither is prey.' },
  { kicker: 'Did You Know?', title: 'Build A Whole Website', body: 'Pages, apps, dashboards and documents from a plain-English ask — built, checked, and handed back as a link you can open.' },
];

export function MuseCompassPortal({ forceStatic = false }: { forceStatic?: boolean }) {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<() => void>(() => {});
  const [tale, setTale] = useState(0);
  const [spins, setSpins] = useState(0);
  const [copied, setCopied] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const interactedRef = useRef(false);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  const [staticMode] = useState(() => forceStatic || (typeof window !== 'undefined'
    && (window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || !window.WebGLRenderingContext)));

  // Automation: rotate tales every 9s until first interaction.
  useEffect(() => {
    if (staticMode) return;
    const id = window.setInterval(() => {
      if (!interactedRef.current && !pausedRef.current && !document.hidden) {
        setTale((v) => (v + 1) % MUSE_TALES.length);
      }
    }, 9000);
    return () => window.clearInterval(id);
  }, [staticMode]);

  useEffect(() => {
    if (staticMode) return;
    let raf = 0;
    let disposed = false;
    let cleanup = () => {};
    const start = async () => {
      const THREE = await import('three');
      if (disposed || !canvasRef.current || !wrapRef.current) return;
      const wrap = wrapRef.current;
      const SAGE = 0x446b54, DARK = 0x17352a, ORANGE = 0xe86a2c, GOLD = 0xe9b44c, CREAM = 0xf7f1e3;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: true });
      } catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x1d4033);
      scene.fog = new THREE.Fog(0x1d4033, 16, 34);
      const camera = new THREE.PerspectiveCamera(42, 2.2, 0.1, 100);
      scene.add(new THREE.HemisphereLight(CREAM, DARK, 1.0));
      const sun = new THREE.DirectionalLight(0xfff2d8, 2.0);
      sun.position.set(5, 8, 6); scene.add(sun);
      const glow = new THREE.PointLight(ORANGE, 8, 16); glow.position.set(0, 1, 4); scene.add(glow);

      let seed = 42; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

      // Portal rings
      const rings: InstanceType<typeof THREE.Mesh>[] = [];
      [[2.45, GOLD], [2.85, SAGE], [3.3, ORANGE]].forEach(([r, c], i) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r as number, 0.045, 12, 110),
          new THREE.MeshStandardMaterial({ color: c as number, emissive: c as number, emissiveIntensity: 0.55, metalness: 0.6, roughness: 0.35 }));
        ring.rotation.set(0.25 + i * 0.22, i * 0.5, 0); ring.position.y = 0.62; ring.scale.setScalar(0.82);
        scene.add(ring); rings.push(ring);
      });

      // Compass
      const compass = new THREE.Group();
      const brass = new THREE.MeshStandardMaterial({ color: 0xc9973f, metalness: 0.85, roughness: 0.28 });
      compass.add(new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.17, 24, 72), brass));
      const face = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.12, 64),
        new THREE.MeshStandardMaterial({ color: CREAM, roughness: 0.55 }));
      face.rotation.x = Math.PI / 2; compass.add(face);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.06, i % 3 === 0 ? 0.3 : 0.16, 0.04),
          new THREE.MeshStandardMaterial({ color: i === 0 ? ORANGE : DARK, roughness: 0.5 }));
        tick.position.set(Math.sin(a) * 1.32, Math.cos(a) * 1.32, 0.08); tick.rotation.z = -a; compass.add(tick);
      }
      const needle = new THREE.Group();
      const north = new THREE.Mesh(new THREE.ConeGeometry(0.17, 1.25, 4),
        new THREE.MeshStandardMaterial({ color: ORANGE, roughness: 0.35 }));
      north.position.y = 0.55; north.scale.z = 0.35;
      const south = new THREE.Mesh(new THREE.ConeGeometry(0.17, 1.25, 4),
        new THREE.MeshStandardMaterial({ color: DARK, roughness: 0.35 }));
      south.position.y = -0.55; south.rotation.z = Math.PI; south.scale.z = 0.35;
      needle.add(north, south); needle.position.z = 0.16; compass.add(needle);
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), brass);
      hub.position.z = 0.18; compass.add(hub);
      scene.add(compass);

      // Five orbs lighting in sequence (automation)
      const orbs: { mat: InstanceType<typeof THREE.MeshStandardMaterial>; mesh: InstanceType<typeof THREE.Mesh> }[] = [];
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        const mat = new THREE.MeshStandardMaterial({ color: GOLD, emissive: ORANGE, emissiveIntensity: 0.15, roughness: 0.3 });
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), mat);
        mesh.position.set(Math.cos(a) * 1.95, 0.62 + Math.sin(a) * 1.95, 0.3);
        scene.add(mesh); orbs.push({ mat, mesh });
      }

      // Orbiting token stars
      const starGeo = new THREE.BufferGeometry();
      const starArr = new Float32Array(320 * 3);
      for (let i = 0; i < 320; i++) {
        const a = rnd() * Math.PI * 2, r = 2.6 + rnd() * 4.6;
        starArr[i * 3] = Math.cos(a) * r; starArr[i * 3 + 1] = (rnd() - 0.5) * 4.4; starArr[i * 3 + 2] = Math.sin(a) * r * 0.45 - 1;
      }
      starGeo.setAttribute('position', new THREE.BufferAttribute(starArr, 3));
      const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: GOLD, size: 0.075, transparent: true, opacity: 0.85 }));
      scene.add(stars);

      // Burst particles
      const BURST = 260;
      const burstGeo = new THREE.BufferGeometry();
      const burstArr = new Float32Array(BURST * 3);
      const burstVel = new Float32Array(BURST * 3);
      burstGeo.setAttribute('position', new THREE.BufferAttribute(burstArr, 3));
      const burstMat = new THREE.PointsMaterial({ color: 0xffc46b, size: 0.11, transparent: true, opacity: 0 });
      scene.add(new THREE.Points(burstGeo, burstMat));
      let burstT = 99;
      burstRef.current = () => {
        burstT = 0;
        for (let i = 0; i < BURST; i++) {
          const a = rnd() * Math.PI * 2, up = rnd() * 2 - 0.4, sp = 1.6 + rnd() * 3.4;
          burstArr[i * 3] = 0; burstArr[i * 3 + 1] = 0.62; burstArr[i * 3 + 2] = 0.6;
          burstVel[i * 3] = Math.cos(a) * sp; burstVel[i * 3 + 1] = up * sp * 0.7; burstVel[i * 3 + 2] = rnd() * 1.4;
        }
        burstGeo.attributes.position.needsUpdate = true;
      };

      let mx = 0, my = 0, orbit = 0, dragging = false, moved = 0, lastX = 0, t = 0, spinVel = 0, needleAngle = 0;
      const onMove = (e: PointerEvent) => {
        const r = wrap.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        my = ((e.clientY - r.top) / r.height - 0.5) * 2;
        if (dragging) { moved += Math.abs(e.clientX - lastX); orbit = Math.max(-0.6, Math.min(0.6, orbit + (e.clientX - lastX) * 0.004)); lastX = e.clientX; }
      };
      const onDown = (e: PointerEvent) => { dragging = true; moved = 0; lastX = e.clientX; };
      const onUp = () => { dragging = false; };
      wrap.addEventListener('pointermove', onMove);
      wrap.addEventListener('pointerdown', onDown);
      window.addEventListener('pointerup', onUp);
      const fit = () => {
        renderer.setSize(wrap.clientWidth, wrap.clientHeight, false);
        camera.aspect = wrap.clientWidth / wrap.clientHeight;
        camera.updateProjectionMatrix();
      };
      fit(); window.addEventListener('resize', fit);
      let visible = true;
      const io2 = new IntersectionObserver((es) => { visible = es[0].isIntersecting; });
      io2.observe(wrap);

      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (pausedRef.current || document.hidden || !visible) return;
        t += 0.016;
        rings.forEach((ring, i) => { ring.rotation.z += 0.0022 * (i % 2 ? -1 : 1); ring.rotation.y += 0.0016; });
        stars.rotation.z = t * 0.03;
        orbs.forEach((o, i) => {
          const phase = (t * 0.55 - i / 5) % 1;
          const litAmt = Math.max(0, 1 - Math.abs(phase) * 6);
          o.mat.emissiveIntensity = 0.15 + litAmt * 1.7;
          o.mesh.scale.setScalar(1 + litAmt * 0.45);
        });
        spinVel *= 0.965;
        needleAngle += spinVel + Math.sin(t * 0.9) * 0.004;
        needle.rotation.z = needleAngle + mx * 0.7;
        compass.rotation.y = Math.sin(t * 0.4) * 0.16 + mx * 0.32 + orbit * 0.7;
        compass.rotation.x = -0.06 + my * 0.14;
        compass.position.y = 0.62 + Math.sin(t * 1.15) * 0.1; compass.scale.setScalar(0.86);
        if (burstT < 1.6) {
          burstT += 0.016;
          for (let i = 0; i < BURST; i++) {
            burstArr[i * 3] += burstVel[i * 3] * 0.016;
            burstArr[i * 3 + 1] += burstVel[i * 3 + 1] * 0.016;
            burstArr[i * 3 + 2] += burstVel[i * 3 + 2] * 0.016;
            burstVel[i * 3 + 1] -= 1.7 * 0.016;
          }
          burstGeo.attributes.position.needsUpdate = true;
          burstMat.opacity = Math.max(0, 1 - burstT / 1.6);
        }
        camera.position.set(Math.sin(orbit) * 10.8 + mx * 0.5, 1.1 - my * 0.5, Math.cos(orbit) * 10.8);
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      };
      loop();
      cleanup = () => {
        cancelAnimationFrame(raf);
        wrap.removeEventListener('pointermove', onMove);
        wrap.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('resize', fit);
        io2.disconnect();
        renderer.dispose();
      };
      // expose spin to click handler via burstRef companion
      (burstRef as { spin?: () => void }).spin = () => { spinVel += 0.55; };
    };
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { io.disconnect(); void start(); }
    });
    if (wrapRef.current) io.observe(wrapRef.current);
    return () => { disposed = true; io.disconnect(); cleanup(); };
  }, [staticMode]);

  const activate = () => {
    interactedRef.current = true;
    setSpins((v) => v + 1);
    setTale((v) => (v + 1) % MUSE_TALES.length);
    burstRef.current();
    (burstRef as { spin?: () => void }).spin?.();
  };
  const copyCode = async () => {
    interactedRef.current = true;
    try { await navigator.clipboard.writeText('5ODPY6'); } catch { /* clipboard unavailable */ }
    setCopied(true);
    burstRef.current();
    window.setTimeout(() => setCopied(false), 2000);
  };
  const current = MUSE_TALES[tale];

  return (
    <section className="bv2-muse" aria-label="Muse invite interactive compass">
      <div ref={wrapRef as React.RefObject<HTMLDivElement>} className="bv2-muse-stage" data-muse-portal data-tale-index={tale} data-spins={spins}>
        {staticMode ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="bv2-muse-fallback" src="/blog-v2/three-hero-compass.png"
            alt="Brass compass over a sage trail" />
        ) : (
          <canvas ref={canvasRef} aria-hidden="true" />
        )}
        <button type="button" className="bv2-muse-hit" onClick={activate}
          aria-label="Spin the compass for the next tale" />
        <div className="bv2-muse-hint">Click The Compass · Drag To Orbit</div>
        {!staticMode ? (
          <button type="button" className="bv2-three-pause" aria-pressed={paused}
            onClick={() => setPaused((v) => !v)}>{paused ? 'Play Motion' : 'Pause Motion'}</button>
        ) : null}
        <article className="bv2-muse-tale" aria-live="polite">
          <div className="bv2-three-kicker">{current.kicker}</div>
          <h3>{current.title}</h3>
          <p>{current.body}</p>
          <div className="bv2-muse-dots" aria-hidden="true">
            {MUSE_TALES.map((_, i) => <span key={i} className={i === tale ? 'on' : undefined} />)}
          </div>
        </article>
      </div>
      <div className="bv2-muse-code-row">
        <span className="bv2-muse-code">5ODPY6</span>
        <button type="button" className="bv2-three-cta" onClick={copyCode}>{copied ? 'Copied ✓' : 'Copy Code'}</button>
        <a className="bv2-muse-join" href="https://muse.ai/join" target="_blank" rel="noopener noreferrer">Join At muse.ai →</a>
      </div>
      <p className="bv2-meta">Join first, then redeem <strong>5ODPY6</strong> in Settings within 48 hours. We both get 1 billion Muse tokens.</p>
    </section>
  );
}
