import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Aricon, iconArrowUpRight, iconArrowRight } from '@aricons/react';
import { services } from '../data/services';
import Illustration from './Illustration';
import Doodle, { DoodleScatter, DoodleDivider } from './Doodle';

export default function Services() {
  const [activeImage, setActiveImage] = useState(null);

  // High-framerate zero-rerender spring physics for cursor follower
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 220, mass: 0.15 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX + 24);
      mouseY.set(e.clientY - 95);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section id="services" aria-label="Capabilities" className="relative bg-paper text-ink py-24 px-6 md:px-12 grid-lines overflow-x-clip">
      <DoodleScatter items={[
        ['bolt', 'top-20 right-2 w-9 h-9 text-pop rotate-12 hidden md:block'],
        ['code', 'top-[38%] left-1 w-8 h-8 text-popcyan -rotate-6 hidden lg:block'],
        ['eye', 'bottom-40 right-1 w-9 h-9 text-pop hidden lg:block'],
        ['flower', 'bottom-12 left-2 w-8 h-8 text-pop hidden md:block'],
        ['dots', 'bottom-16 right-[36%] w-9 h-9 text-popcyan/60 hidden xl:block'],
      ]} />
      {/* Section Header */}
      <div className="flex justify-between items-start pb-8 border-b border-ink/20 text-xs font-mono tracking-widest uppercase pop-label">
        <span className="flex items-center gap-2">CORE CAPABILITIES <Doodle name="target" className="w-6 h-6 text-pop" /></span>
        <span>04 / 07</span>
      </div>

      {/* Main Title */}
      <div className="py-12">
        <h2 className="section-wordmark font-display font-extrabold text-ink">
          CAPABILITIES <Doodle name="crown" className="inline-block align-baseline w-9 h-9 md:w-14 md:h-14 text-pop rotate-6" />
        </h2>
        <Doodle name="squiggle" className="mt-2 w-44 h-7 text-popcyan" />
        <div className="flex items-center gap-4 text-base md:text-xl font-medium text-ink-soft mt-2">
          <span>we architect systems</span>
          <span className="w-12 h-[3px] rounded-full pop-btn-bg" />
          <span>we build for raw speed.</span>
          <Doodle name="rocket" className="w-8 h-8 text-pop rotate-6" />
        </div>
      </div>

      {/* Services List */}
      <div className="border-t border-ink/30 my-8">
        {services.map((item, idx) => (
          <motion.div
            key={item.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ x: 8 }}
            style={{ willChange: 'transform' }}
            onMouseEnter={() => setActiveImage(item.illustration)}
            onMouseLeave={() => setActiveImage(null)}
            className="group relative border-b border-ink/20 py-8 md:py-12 px-2 md:px-4 flex flex-col md:flex-row md:items-center justify-between transition-colors duration-400 hover:bg-pop/10 cursor-pointer gpu-accelerated select-none"
          >
            <div className="flex items-baseline gap-6 md:gap-12">
              <span className="font-mono text-sm md:text-xl font-semibold text-pop font-bold group-hover:text-popcyan transition-colors duration-300 flex items-center gap-2">
                {item.num}
                <Doodle name={['code', 'phone', 'music', 'cube', 'bulb', 'chat'][idx % 6]} className={`w-7 h-7 md:w-9 md:h-9 ${['text-pop', 'text-pop', 'text-pop', 'text-pop', 'text-pop', 'text-pop'][idx % 6]} -rotate-6`} />
              </span>
              <h3 className="text-3xl md:text-6xl font-extrabold font-display tracking-tight text-ink pop-hover-text group-hover:translate-x-1 transition-transform duration-300">
                {item.title}
              </h3>
            </div>

            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <p className="text-sm md:text-xl font-medium text-ink-soft max-w-md group-hover:text-ink transition-colors duration-300">
                {item.desc}
              </p>
              <div className="hidden md:flex p-2 rounded-full border border-ink/0 group-hover:border-pop group-hover:text-pop transition-all duration-300 shrink-0">
                <Aricon
                  icon={iconArrowUpRight}
                  size={22}
                  className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 ease-out"
                  morph={{ state: activeImage === item.illustration ? 'hover' : null, states: { hover: iconArrowRight } }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <DoodleDivider className="mt-10" />
      {/* Floating Image Cursor Follower */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
            className="fixed top-0 left-0 pointer-events-none z-30 hidden md:block w-72 h-48 rounded-lg overflow-hidden border border-paper shadow-2xl gpu-accelerated"
            style={{
              x: smoothX,
              y: smoothY,
              willChange: 'transform',
            }}
          >
            <Illustration name={activeImage} title="Service illustration" className="w-full h-full" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
