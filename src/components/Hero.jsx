import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Aricon, iconArrowDown, iconChevronsDown, iconDownload } from '@aricons/react';
import Doodle, { DoodleScatter } from './Doodle';
import { CurrentlyBuilding } from './Extras';

function TiltCard({ children, className = '' }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { damping: 20, stiffness: 220 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { damping: 20, stiffness: 220 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
      className={`perspective-1000 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {

  return (
    <section id="top" aria-label="Hero Overview" className="relative min-h-screen bg-paper text-ink flex flex-col justify-between pt-28 md:pt-32 pb-12 px-6 md:px-12 grid-lines overflow-hidden">
      <DoodleScatter items={[
        ['sun', 'top-[21%] right-2 w-10 h-10 text-pop opacity-80 hidden lg:block'],
        ['star', 'top-[30%] right-[20%] w-7 h-7 text-pop -rotate-12 hidden md:block'],
        ['sparkles', 'top-[40%] right-2 w-8 h-8 text-pop hidden md:block'],
        ['arrow', 'top-[44%] left-1 w-8 h-8 text-popcyan rotate-12 hidden lg:block'],
        ['spiral', 'bottom-32 left-1 w-8 h-8 text-pop opacity-70 hidden md:block'],
        ['heart', 'top-[54%] right-2 w-7 h-7 text-pop rotate-6 hidden lg:block'],
        ['cloud', 'bottom-24 left-[36%] w-10 h-10 text-popcyan/60 hidden xl:block'],
        ['dots', 'bottom-24 right-2 w-10 h-10 text-pop opacity-70 hidden md:block'],
        ['bolt', 'bottom-28 left-[58%] w-6 h-6 text-pop rotate-12 hidden xl:block'],
      ]} />
      {/* Top Banner Tagline */}
      <div className="flex justify-between items-start pt-4 border-t border-ink/20 text-xs font-semibold tracking-wider text-ink-soft uppercase font-mono">
        <span className="flex items-center gap-2">FULL-STACK DEVELOPER &amp; UI ARCHITECT <Doodle name="code" className="w-6 h-6 text-popcyan -rotate-6" /></span>
        <span className="hidden sm:flex items-center gap-2">STD / 24—26 <Doodle name="crown" className="w-6 h-6 text-pop rotate-6" /></span>
      </div>

      {/* Name — normal professional scale, no watermark */}
      <div className="my-auto py-8">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="hero-wordmark font-display font-extrabold select-none"
        >
          <span className="inline-block">Aniruth</span> <span className="inline-block pop-text">Reddy</span>
        </motion.h1>
        <p className="mt-3 font-mono text-xs md:text-sm tracking-widest uppercase pop-label">
          Builder of Dacovo — Every parcel, tracked. <Doodle name="package" className="inline-block align-middle w-6 h-6 text-popcyan -rotate-6" />
        </p>
        <Doodle name="squiggle" className="mt-2 w-40 h-7 text-popcyan" />

        {/* Editorial Content Grid & Atmospheric Accent Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mt-8 min-w-0">
          {/* Main Description */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="md:col-span-7 min-w-0"
          >
            <p className="text-lg md:text-2xl font-medium leading-tight text-ink-soft max-w-2xl">
              I build products end to end — Dacovo for parcel tracking, real-time audio tools, and bespoke digital platforms with butter-smooth interactive design.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="/resume.html"
                download="Aniruth-Reddy-Resume.html"
                className="inline-flex items-center gap-2 rounded-full pop-btn px-6 py-3 font-mono text-sm font-bold"
              >
                <Aricon icon={iconDownload} size={16} /> Download resume
              </a>
              <a
                href="/resume.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink/30 px-6 py-3 font-mono text-sm font-bold text-ink hover:border-pop hover:text-pop transition-colors"
              >
                View resume
              </a>
            </div>
            <CurrentlyBuilding />
            <div className="mt-4 flex items-center gap-4" aria-hidden="true">
              <Doodle name="pencil" className="w-8 h-8 text-pop -rotate-6" />
              <Doodle name="rocket" className="w-8 h-8 text-popcyan rotate-6" />
              <Doodle name="music" className="w-8 h-8 text-pop -rotate-3" />
              <Doodle name="coffee" className="hidden sm:block w-8 h-8 text-pop rotate-3" />
            </div>
          </motion.div>

          {/* User's Gradient Editorial Accent Card with 3D Tilt */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 min-w-0 flex flex-col md:items-end"
          >
            <TiltCard className="w-full max-w-xs min-w-0 cursor-pointer">
              <div className="relative group overflow-hidden rounded-lg border-2 border-pop/50 p-2 bg-paper/60 shadow-[6px_6px_0_var(--pop-shadow)] backdrop-blur-sm shadow-sm hover:shadow-lg transition-shadow duration-500">
                <div className="relative aspect-[8/3] w-full overflow-hidden rounded bg-black">
                  <img src="/dacovo-banner.svg" alt="Dacovo — Every parcel, tracked. banner" width="1600" height="600" className="block w-full h-full max-w-full object-contain object-center" />
                </div>
                <div className="flex justify-between items-center mt-2 px-1 text-[11px] font-mono text-ink-soft">
                  <a href="https://github.com/aniruthramidi/XkargO/releases/tag/v1.1.0" target="_blank" rel="noreferrer" className="font-bold text-pop hover:text-popcyan transition-colors">DACOVO · DOWNLOAD ↓</a>
                  <span className="font-bold text-ink">©2026</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom Bar */}
      <div className="flex justify-between items-center pt-6 border-t border-ink/20 text-xs font-mono">
        <div className="flex items-center gap-4 text-ink-soft">
          <span className="font-bold text-pop">01 / 07</span>
          <span className="hidden sm:flex items-center gap-2">FULL-STACK &amp; UI SYSTEMS <Doodle name="check" className="w-5 h-5 text-pop" /></span>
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
          className="flex items-center gap-2 font-bold text-pop hover:text-popcyan transition-colors cursor-pointer group"
        >
          <span>EXPLORE PROFILE &amp; WORK</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: [0.45, 0, 0.55, 1] }}
          >
            <Aricon icon={iconArrowDown} size={16} className="group-hover:translate-y-0.5 transition-transform" morph={{ states: { hover: iconChevronsDown } }} />
          </motion.div>
        </a>
      </div>
    </section>
  );
}
