import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';

const DACOVO_DOWNLOAD = 'https://github.com/aniruthramidi/XkargO/releases/tag/v1.1.0';

function scrollToWork(e) {
  e.preventDefault();
  if (window.__lenis) {
    window.__lenis.scrollTo('#work', { duration: 1.2 });
  } else {
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function Hero() {
  return (
    <section id="top" aria-label="Hero Overview" className="relative min-h-screen bg-paper text-ink flex flex-col justify-between pt-28 md:pt-32 pb-12 px-6 md:px-12 grid-lines overflow-hidden">
      {/* Top Banner Tagline */}
      <div className="flex justify-between items-start pt-4 border-t border-ink/20 text-xs font-semibold tracking-wider text-ink-soft uppercase font-mono">
        <span>FULL-STACK DEVELOPER &amp; UI ARCHITECT</span>
        <span className="hidden sm:inline">STD / 24—26</span>
      </div>

      <div className="my-auto py-8 w-full min-w-0">
        {/* Name — responsive, wraps instead of clipping */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="hero-wordmark font-display font-extrabold select-none"
        >
          <span className="inline-block">Aniruth</span>{' '}
          <span className="inline-block">Reddy</span>
        </motion.h1>
        <p className="mt-3 font-mono text-xs md:text-sm tracking-widest text-ink-soft uppercase">
          Builder of Dacovo — Every parcel, tracked.
        </p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-6 text-lg md:text-2xl font-medium leading-tight text-ink-soft max-w-2xl"
        >
          I build products end to end — Dacovo for parcel tracking, real-time audio tools, and bespoke digital platforms with butter-smooth interactive design.
        </motion.p>

        {/* Dacovo wide banner — full width under the name */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 w-full"
        >
          <div className="group relative overflow-hidden rounded-xl border border-ink/15 bg-black shadow-sm hover:shadow-xl transition-shadow duration-500">
            <a
              href="#work"
              onClick={scrollToWork}
              aria-label="View Dacovo in the showcase"
              className="block"
            >
              <img
                src="/dacovo-banner.svg"
                alt="Dacovo — Every parcel, tracked. Parcel tracking app banner"
                width="1600"
                height="600"
                className="block w-full h-auto group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              />
            </a>
            <a
              href={DACOVO_DOWNLOAD}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold text-black shadow-lg hover:bg-cyan-300 transition-colors"
            >
              <Download size={16} />
              Download Dacovo
            </a>
          </div>
          <div className="flex flex-wrap justify-between items-center gap-2 mt-2 px-1 text-[11px] font-mono text-ink-soft">
            <span>DACOVO — EVERY PARCEL, TRACKED.</span>
            <span className="flex items-center gap-4">
              <a href="#work" onClick={scrollToWork} className="inline-flex items-center gap-1 font-semibold text-ink hover:opacity-70 transition-opacity">
                VIEW SHOWCASE <ArrowUpRight size={13} />
              </a>
              <span className="font-bold text-ink">©2026</span>
            </span>
          </div>
        </motion.div>
      </div>

      {/* Hero Bottom Bar */}
      <div className="flex justify-between items-center pt-6 border-t border-ink/20 text-xs font-mono">
        <div className="flex items-center gap-4 text-ink-soft">
          <span className="font-bold text-ink">01 / 07</span>
          <span className="hidden sm:inline">FULL-STACK &amp; UI SYSTEMS</span>
        </div>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            if (window.__lenis) {
              window.__lenis.scrollTo('#about', { duration: 1.2 });
            } else {
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="flex items-center gap-2 font-semibold hover:opacity-75 transition-opacity cursor-pointer group"
        >
          <span>EXPLORE PROFILE &amp; WORK</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: [0.45, 0, 0.55, 1] }}
          >
            <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
          </motion.div>
        </a>
      </div>
    </section>
  );
}
