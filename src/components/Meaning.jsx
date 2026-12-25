import React from 'react';
import { motion } from 'framer-motion';
import Illustration from './Illustration';
import Doodle, { DoodleScatter, DoodleDivider } from './Doodle';

const columns = [
  { num: '01 / CRAFT', doodle: 'pencil', text: 'Code as an intentional craft — every line written on purpose, nothing copy-pasted into place.' },
  { num: '02 / SYSTEMS', doodle: 'cube', text: 'Modular architecture with reasoning — small pieces, clear boundaries, easy to change.' },
  { num: '03 / INTERACTION', doodle: 'heart', text: 'Delight in every micro-motion — the small details are what people actually feel.' },
];

export default function Meaning() {
  return (
    <section id="meaning" aria-label="The Philosophy" className="relative bg-paper text-ink overflow-x-clip py-20 md:py-24 flex flex-col justify-between px-4 sm:px-6 md:px-12 grid-lines">
      <DoodleScatter items={[
        ['sun', 'top-16 right-2 w-9 h-9 text-amber-500 hidden md:block'],
        ['flower', 'bottom-20 left-1 w-9 h-9 text-pop hidden md:block'],
        ['moon', 'bottom-12 right-2 w-8 h-8 text-violet-500 hidden lg:block'],
        ['sparkles', 'top-[45%] left-1 w-8 h-8 text-popcyan hidden lg:block'],
        ['dots', 'top-16 left-[38%] w-9 h-9 text-pop-light/70 hidden xl:block'],
      ]} />
      <div className="relative flex flex-wrap justify-between gap-2 items-start pb-8 border-b border-ink/20 text-xs font-mono tracking-widest uppercase pop-label">
        <span className="flex items-center gap-2">THE PHILOSOPHY <Doodle name="star" className="w-5 h-5 text-popcyan -rotate-12" /></span>
        <span>05 / 07</span>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative my-10 md:my-auto w-full max-w-6xl mx-auto rounded-2xl overflow-hidden border border-ink/20 shadow-2xl group select-none"
      >
        {/* Hand-drawn backdrop fills the frame; content flows above it so
            nothing is cropped or overlapped at any width. */}
        <div className="absolute inset-0" aria-hidden="true">
          <Illustration name="philosophy" title="" className="w-full h-full" />
          <div className="absolute inset-0 bg-ink/45" />
        </div>

        <Doodle name="sun" className="absolute top-3 right-3 z-0 w-8 h-8 md:w-10 md:h-10 text-amber-300 opacity-40 hidden sm:block" />
        <Doodle name="spiral" className="absolute bottom-3 left-3 z-0 w-7 h-7 text-popcyan-light opacity-40 hidden md:block" />
        <Doodle name="heart" className="absolute bottom-3 right-3 z-0 w-7 h-7 text-rose-300 opacity-40 rotate-6 hidden lg:block" />
        <div className="relative z-10 p-5 sm:p-8 md:p-12 lg:p-16 flex flex-col gap-10 md:gap-16 text-paper min-w-0">
          <div className="min-w-0">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="font-extrabold font-display tracking-tight max-w-full break-words"
              style={{ fontSize: 'clamp(1.9rem, 7.2vw, 5.75rem)', lineHeight: 0.98 }}
            >
              THE PHILOSOPHY <Doodle name="bulb" className="inline-block align-baseline w-8 h-8 sm:w-11 sm:h-11 text-amber-300 -rotate-6" />
            </motion.h2>
            <Doodle name="squiggle" className="mt-3 w-36 sm:w-48 h-7 text-popcyan-light" />
            <p className="mt-4 max-w-xl text-sm sm:text-base md:text-lg font-medium leading-relaxed text-paper/90">
              How I think about building software — sketched out, then engineered properly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 border-t border-paper/25 pt-6 min-w-0">
            {columns.map((col, i) => (
              <motion.div
                key={col.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, rotate: i === 1 ? 0.6 : -0.6 }}
                className="min-w-0 rounded-xl bg-ink/40 backdrop-blur-sm border border-paper/15 p-4 md:p-5"
              >
                <Doodle name={col.doodle} className="w-9 h-9 md:w-11 md:h-11 text-popcyan-light mb-3" />
                <span className="font-mono text-xs md:text-sm font-bold tracking-widest text-paper block mb-2">{col.num}</span>
                <p className="text-sm md:text-base leading-relaxed text-paper/90 break-words">{col.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="pt-8 border-t border-ink/20 flex flex-wrap justify-between gap-2 items-center text-xs font-mono text-ink-soft">
        <span className="flex items-center gap-2">PHILOSOPHY <Doodle name="arrow" className="w-6 h-6 text-popcyan rotate-45" /></span>
        <span className="flex items-center gap-2"><Doodle name="check" className="w-5 h-5 text-emerald-600" /> ©2026</span>
      </div>
      <DoodleDivider className="mt-10" />
    </section>
  );
}
