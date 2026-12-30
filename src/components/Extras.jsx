import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, FolderGit2, GitFork, Hammer } from 'lucide-react';
import { Aricon, iconStar, iconArrowUpRight, iconExternalLink } from '@aricons/react';
import {
  SiReact, SiJavascript, SiTypescript, SiPython, SiNodedotjs, SiExpress,
  SiMongodb, SiFastapi, SiExpo, SiTailwindcss, SiGit, SiVercel, SiSupabase,
  SiPostgresql,
} from 'react-icons/si';
import { FaGithub } from 'react-icons/fa';
import Doodle, { DoodleScatter, DoodleDivider } from './Doodle';
import { projects } from '../data/projects';

// Adapter so the Aricon star fits the ghCards Icon-component pattern (size/className props).
function StarIcon({ size, className }) {
  return <Aricon icon={iconStar} size={size} className={className} />;
}

/* ------------------------------------------------------------------ */
/* Currently building — honest live status strip                        */
/* ------------------------------------------------------------------ */
export function CurrentlyBuilding() {
  return (
    <div className="relative z-10 mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-full border-2 border-ink/20 px-5 py-3 font-mono text-xs md:text-sm w-fit max-w-full">
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pop opacity-60" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pop" />
      </span>
      <span className="font-bold tracking-widest uppercase pop-label flex items-center gap-2">
        <Hammer size={14} /> Currently building
      </span>
      <span className="text-ink-soft">
        Dacovo v1.2.0 — shipping estimator + barcode scan, in PWA testing
      </span>
      <a
        href="https://trackly-pwa.vercel.app"
        target="_blank"
        rel="noreferrer"
        className="font-bold text-pop inline-flex items-center gap-1"
      >
        Try PWA <Aricon icon={iconArrowUpRight} size={14} morph={{ states: { hover: iconExternalLink } }} />
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Cursor doodle trail — subtle, desktop fine-pointer only             */
/* ------------------------------------------------------------------ */
export function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let raf = 0;
    let points = [];
    let last = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const now = performance.now();
      if (now - last < 28) return; // throttle: sparse, subtle
      last = now;
      points.push({ x: e.clientX, y: e.clientY, t: now, r: (points.length % 5) - 2 });
      if (points.length > 26) points = points.slice(-26);
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const draw = () => {
      const now = performance.now();
      points = points.filter((p) => now - p.t < 650);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // sketchy dashed trail (cobalt in light mode, cyan in dark)
      const trail = document.documentElement.dataset.theme === 'dark' ? '0, 212, 255' : '43, 75, 255';
      ctx.strokeStyle = `rgba(${trail}, 0.35)`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 7]);
      ctx.lineCap = 'round';
      ctx.beginPath();
      points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x + p.r, p.y + p.r);
      });
      ctx.stroke();
      // tiny star at the head
      const head = points[points.length - 1];
      if (head) {
        ctx.setLineDash([]);
        ctx.strokeStyle = `rgba(${trail}, 0.55)`;
        ctx.beginPath();
        for (let i = 0; i < 4; i += 1) {
          const a = (i * Math.PI) / 2 + 0.4;
          ctx.moveTo(head.x - Math.cos(a) * 6, head.y - Math.sin(a) * 6);
          ctx.lineTo(head.x + Math.cos(a) * 6, head.y + Math.sin(a) * 6);
        }
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] hidden md:block"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Animated counter — real numbers only                                */
/* ------------------------------------------------------------------ */
function Counter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView || value == null) return undefined;
    const dur = 900;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {value == null ? '—' : shown}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Skills + GitHub stats + real counters                               */
/* ------------------------------------------------------------------ */
const SKILLS = [
  { name: 'React', Icon: SiReact },
  { name: 'React Native / Expo', Icon: SiExpo },
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'Python', Icon: SiPython },
  { name: 'FastAPI', Icon: SiFastapi },
  { name: 'Node.js', Icon: SiNodedotjs },
  { name: 'Express', Icon: SiExpress },
  { name: 'MongoDB', Icon: SiMongodb },
  { name: 'Postgres', Icon: SiPostgresql },
  { name: 'Supabase', Icon: SiSupabase },
  { name: 'Tailwind CSS', Icon: SiTailwindcss },
  { name: 'Git / GitHub', Icon: SiGit },
  { name: 'Vercel', Icon: SiVercel },
];

export function SkillsGithub() {
  const [gh, setGh] = useState(null);
  const [ghState, setGhState] = useState('loading'); // loading | live | fallback

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/aniruthramidi'),
          fetch('https://api.github.com/users/aniruthramidi/repos?per_page=100'),
        ]);
        if (!userRes.ok) throw new Error('github user fetch failed');
        const user = await userRes.json();
        let stars = null;
        let forks = null;
        if (reposRes.ok) {
          const repos = await reposRes.json();
          if (Array.isArray(repos)) {
            stars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
            forks = repos.reduce((s, r) => s + (r.forks_count || 0), 0);
          }
        }
        if (cancelled) return;
        setGh({
          repos: user.public_repos,
          followers: user.followers,
          following: user.following,
          stars,
          forks,
        });
        setGhState('live');
      } catch {
        if (!cancelled) setGhState('fallback');
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const showcase = projects.filter((p) => p.tier === 'showcase').length;
  const counters = [
    { label: 'Projects listed here', value: projects.length },
    { label: 'Showcase projects', value: showcase },
    { label: 'Public GitHub repos', value: gh?.repos ?? null },
    { label: 'GitHub followers', value: gh?.followers ?? null },
  ];

  const ghCards = [
    { label: 'Public repos', value: gh?.repos, Icon: FolderGit2 },
    { label: 'Followers', value: gh?.followers, Icon: Users },
    { label: 'Stars earned', value: gh?.stars, Icon: StarIcon },
    { label: 'Forks', value: gh?.forks, Icon: GitFork },
  ];

  return (
    <section id="skills" aria-label="Skills and GitHub" className="relative bg-paper text-ink py-24 px-6 md:px-12 grid-lines overflow-hidden">
      <DoodleScatter items={[
        ['bolt', 'top-24 right-2 w-8 h-8 text-pop rotate-12 hidden md:block'],
        ['star', 'bottom-24 left-1 w-8 h-8 text-pop -rotate-12 hidden lg:block'],
        ['dots', 'bottom-16 right-[30%] w-10 h-10 text-pop/70 hidden xl:block'],
      ]} />
      <div className="flex justify-between items-start pb-8 border-b border-ink/20 text-xs font-mono tracking-widest uppercase pop-label">
        <span className="flex items-center gap-2">SKILLS &amp; GITHUB <Doodle name="code" className="w-6 h-6 text-pop -rotate-6" /></span>
        <span>STACK</span>
      </div>

      <div className="max-w-7xl mx-auto pt-14">
        <h2 className="section-wordmark font-display font-bold">
          Toolbox <Doodle name="sparkles" className="inline-block align-baseline w-8 h-8 md:w-11 md:h-11 text-pop rotate-6" />
        </h2>

        {/* Skills with icons */}
        <ul className="mt-10 flex flex-wrap gap-3" aria-label="Skills">
          {SKILLS.map(({ name, Icon }, i) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 rounded-full border-2 border-ink/20 bg-paper px-4 py-2.5 font-mono text-sm font-semibold hover:border-pop hover:shadow-[4px_4px_0_var(--pop-shadow)] transition-all"
            >
              <Icon className="w-5 h-5 text-pop shrink-0" aria-hidden="true" />
              {name}
            </motion.li>
          ))}
        </ul>

        {/* Real counters */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-ink/20 border-2 border-ink/20 rounded-lg overflow-hidden">
          {counters.map((c) => (
            <div key={c.label} className="bg-paper p-6 md:p-8">
              <p className="font-display text-4xl md:text-6xl font-extrabold pop-text">
                <Counter value={c.value} />
              </p>
              <p className="mt-2 font-mono text-xs tracking-widest uppercase text-ink-soft">{c.label}</p>
            </div>
          ))}
        </div>

        {/* GitHub live stats */}
        <div className="mt-10 rounded-lg border-2 border-ink/20 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="flex items-center gap-3 font-display text-xl md:text-2xl font-bold">
              <FaGithub className="text-pop" size={26} aria-hidden="true" />
              github.com/aniruthramidi
            </p>
            <span className="font-mono text-xs tracking-widest uppercase text-ink-soft flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${ghState === 'live' ? 'bg-pop animate-pulse-dot' : 'bg-ink-soft'}`} aria-hidden="true" />
              {ghState === 'live' ? 'Live from GitHub API' : ghState === 'loading' ? 'Loading…' : 'Live stats unavailable right now'}
            </span>
          </div>
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {ghCards.map(({ label, value, Icon }) => (
              <div key={label}>
                <p className="flex items-center gap-2 font-display text-3xl md:text-4xl font-extrabold">
                  <Icon size={22} className="text-pop shrink-0" aria-hidden="true" />
                  <Counter value={value ?? null} />
                </p>
                <p className="mt-1 font-mono text-xs tracking-widest uppercase text-ink-soft">{label}</p>
              </div>
            ))}
          </div>
          <a
            href="https://github.com/aniruthramidi"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full pop-btn px-5 py-2.5 font-mono text-sm font-bold"
          >
            View GitHub <Aricon icon={iconArrowUpRight} size={16} morph={{ states: { hover: iconExternalLink } }} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Timeline journey — real milestones only                             */
/* ------------------------------------------------------------------ */
const TIMELINE = [
  {
    when: '2024 — 2026',
    title: 'Building in public',
    body: 'Full-stack and interactive UI work: Decibel (real-time Web Audio), Trading Bot, Neon Breakout and Calculator Studio — the projects in the showcase and mini tabs above.',
    doodle: 'rocket',
  },
  {
    when: 'Dec 2026',
    title: 'Tunely — my own music service',
    body: 'Expo / React Native music app with a FastAPI backend, 30-second previews and a visible official player for full songs.',
    doodle: 'music',
  },
  {
    when: 'Dec 2026',
    title: 'Dacovo is born',
    body: 'Parcel tracking for India: Gmail auto-import that asks before adding, movement map, Dacovo AI, shipping estimator and barcode scan. iOS, Android and PWA from one codebase.',
    doodle: 'package',
  },
  {
    when: 'Now',
    title: 'Dacovo v1.2.0 in testing',
    body: 'Estimator + scan are in PWA testing ahead of the next release, and this portfolio got doodles all over it.',
    doodle: 'star',
  },
];

export function Timeline() {
  return (
    <section id="journey" aria-label="Journey timeline" className="relative bg-ink text-paper py-24 px-6 md:px-12 grid-lines-dark overflow-hidden">
      <DoodleScatter items={[
        ['spiral', 'top-24 left-1 w-8 h-8 text-pop-light hidden md:block'],
        ['plane', 'bottom-24 right-2 w-9 h-9 text-pop-light -rotate-6 hidden lg:block'],
        ['heart', 'top-[48%] right-1 w-7 h-7 text-pop-light rotate-6 hidden xl:block'],
      ]} />
      <div className="flex justify-between items-start pb-8 border-b border-paper/15 text-xs font-mono tracking-widest uppercase pop-label-light">
        <span className="flex items-center gap-2">JOURNEY <Doodle name="arrow" className="w-6 h-6 text-pop-light rotate-12" /></span>
        <span>TIMELINE</span>
      </div>

      <div className="max-w-5xl mx-auto pt-14">
        <h2 className="section-wordmark font-display font-bold">
          The road <Doodle name="sun" className="inline-block align-baseline w-8 h-8 md:w-11 md:h-11 text-pop-light" />
        </h2>

        <ol className="relative mt-14 border-l-2 border-dashed border-pop-light/50 ml-3 md:ml-6">
          {TIMELINE.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-10 md:pl-14 pb-12 last:pb-2"
            >
              <span className="absolute -left-[13px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink border-2 border-pop-light" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-pop-light" />
              </span>
              <p className="font-mono text-xs font-bold tracking-widest uppercase text-pop-light">{item.when}</p>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold flex items-center gap-3 flex-wrap">
                {item.title}
                <Doodle name={item.doodle} className="w-7 h-7 text-pop-light -rotate-6" />
              </h3>
              <p className="mt-2 text-paper-soft leading-relaxed max-w-2xl">{item.body}</p>
            </motion.li>
          ))}
        </ol>
        <DoodleDivider dark className="mt-10" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Notes — three short, real build notes                               */
/* ------------------------------------------------------------------ */
const NOTES = [
  {
    tag: 'DACOVO',
    title: 'Ask before adding',
    body: 'Gmail auto-import in Dacovo never floods your list. It finds likely parcels, shows them for review, and only adds what you tick. Curation over clutter — that one rule shaped the whole app.',
    doodle: 'package',
  },
  {
    tag: 'DESIGN',
    title: 'Doodles everywhere, visibility first',
    body: 'This site has hand-drawn doodles in every section — but they live in the margins, behind the text, at low opacity. Playful should never mean hard to read.',
    doodle: 'pencil',
  },
  {
    tag: 'BUILDING',
    title: 'One codebase, three platforms',
    body: 'Dacovo ships to iOS, Android and the web (PWA) from a single Expo codebase, with a FastAPI backend. The PWA is where new features get tested first — fastest loop wins.',
    doodle: 'rocket',
  },
];

export function Notes() {
  const [open, setOpen] = useState(0);
  return (
    <section id="notes" aria-label="Build notes" className="relative bg-paper text-ink py-24 px-6 md:px-12 grid-lines overflow-hidden">
      <DoodleScatter items={[
        ['bulb', 'top-24 right-2 w-9 h-9 text-pop hidden md:block'],
        ['flower', 'bottom-20 left-1 w-9 h-9 text-pop hidden lg:block'],
        ['squiggle', 'bottom-12 right-[24%] w-24 h-6 text-pop/70 hidden xl:block'],
      ]} />
      <div className="flex justify-between items-start pb-8 border-b border-ink/20 text-xs font-mono tracking-widest uppercase pop-label">
        <span className="flex items-center gap-2">NOTES <Doodle name="pencil" className="w-6 h-6 text-pop -rotate-6" /></span>
        <span>BUILD LOG</span>
      </div>

      <div className="max-w-7xl mx-auto pt-14">
        <h2 className="section-wordmark font-display font-bold">
          Notes <Doodle name="heart" className="inline-block align-baseline w-8 h-8 md:w-11 md:h-11 text-pop rotate-6" />
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {NOTES.map((note, i) => {
            const isOpen = open === i;
            return (
              <article
                key={note.title}
                className={`rounded-lg border-2 bg-paper p-6 transition-all ${isOpen ? 'border-pop shadow-[6px_6px_0_var(--pop-shadow)]' : 'border-ink/20 hover:border-pop'}`}
              >
                <p className="flex items-center justify-between font-mono text-xs font-bold tracking-widest uppercase">
                  <span className="pop-label">{note.tag}</span>
                  <Doodle name={note.doodle} className="w-7 h-7 text-pop -rotate-6" />
                </p>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight">{note.title}</h3>
                {isOpen ? (
                  <p className="mt-3 text-ink-soft leading-relaxed">{note.body}</p>
                ) : (
                  <p className="mt-3 text-ink-soft leading-relaxed line-clamp-3">{note.body}</p>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="mt-5 font-mono text-sm font-bold text-pop cursor-pointer"
                >
                  {isOpen ? 'Close ↑' : 'Read note ↓'}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
