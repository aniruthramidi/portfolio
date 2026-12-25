import React from 'react';
import { motion } from 'framer-motion';
import Doodle, { DoodleScatter, DoodleDivider } from './Doodle';

export default function Vision() {
  return (
    <section id="vision" aria-label="Vision" className="relative bg-paper text-ink py-24 overflow-hidden border-y border-ink/20">
      <DoodleScatter items={[
        ['eye', 'top-20 right-8 w-12 h-12 text-violet-500 hidden md:block'],
        ['cloud', 'bottom-24 left-6 w-14 h-14 text-popcyan/70 hidden md:block'],
        ['star', 'bottom-16 right-[28%] w-8 h-8 text-amber-500 -rotate-12 hidden lg:block'],
        ['heart', 'top-[58%] left-4 w-8 h-8 text-pop rotate-6 hidden lg:block'],
      ]} />
      {/* Top Header */}
      <div className="px-6 md:px-12 flex justify-between items-start pb-8 border-b border-ink/20 text-xs font-mono tracking-widest uppercase pop-label">
        <span className="flex items-center gap-2">IDEOLOGY / VISION <Doodle name="bulb" className="w-6 h-6 text-popcyan" /></span>
        <span>05 / 07</span>
      </div>

      {/* Kinetic Infinite Marquee */}
      <div className="py-12 pop-btn-bg overflow-hidden select-none my-12 -rotate-1 scale-[1.02]">
        <div className="animate-marquee whitespace-nowrap flex gap-12 font-display text-5xl md:text-8xl font-extrabold tracking-tighter uppercase">
          <div className="flex items-center gap-12 shrink-0">
            <span>FULL-STACK CRAFT</span>
            <Doodle name="star" className="w-10 h-10 md:w-14 md:h-14 text-amber-300 shrink-0" />
            <span>BESPOKE DIGITAL SYSTEMS</span>
            <Doodle name="heart" className="w-10 h-10 md:w-14 md:h-14 text-pop-light shrink-0" />
            <span>HIGH-PERFORMANCE WEB ARCHITECTURE</span>
            <Doodle name="bolt" className="w-10 h-10 md:w-14 md:h-14 text-popcyan-light shrink-0" />
          </div>
          <div className="flex items-center gap-12 shrink-0">
            <span>FULL-STACK CRAFT</span>
            <Doodle name="star" className="w-10 h-10 md:w-14 md:h-14 text-amber-300 shrink-0" />
            <span>BESPOKE DIGITAL SYSTEMS</span>
            <Doodle name="heart" className="w-10 h-10 md:w-14 md:h-14 text-pop-light shrink-0" />
            <span>HIGH-PERFORMANCE WEB ARCHITECTURE</span>
            <Doodle name="bolt" className="w-10 h-10 md:w-14 md:h-14 text-popcyan-light shrink-0" />
          </div>
        </div>
      </div>

      {/* Editorial Content Block */}
      <div className="px-6 md:px-12 max-w-5xl mx-auto py-12">
        <motion.p
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: 'transform, opacity' }}
          className="text-2xl md:text-4xl font-medium leading-tight text-ink tracking-tight"
        >
          Minimalism is not emptiness—it is the deliberate removal of the redundant so that <span className="pop-highlight">clarity, velocity</span>, and essential function can command the user's full focus.
        </motion.p>

        <motion.p 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: 'transform, opacity' }}
          className="text-lg md:text-2xl font-normal text-ink-soft mt-8 leading-snug"
        >
          Every line of code, whether handling Web Audio frequency analysis, algorithmic risk management, or responsive UI components, must exist with intent and execute with uncompromising speed.
        </motion.p>
        <div className="mt-8 flex items-center gap-5" aria-hidden="true">
          <Doodle name="pencil" className="w-9 h-9 text-pop -rotate-6" />
          <Doodle name="squiggle" className="w-36 h-7 text-popcyan" />
          <Doodle name="rocket" className="w-9 h-9 text-violet-500 rotate-6" />
        </div>
        <DoodleDivider className="mt-14" />
      </div>
    </section>
  );
}
