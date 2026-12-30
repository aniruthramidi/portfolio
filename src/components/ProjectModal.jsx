import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Aricon, iconClose, iconArrowUpRight, iconExternalLink, iconCheck, iconDownload } from '@aricons/react';
import { FaGithub } from 'react-icons/fa';
import Illustration from './Illustration';
import Doodle, { DoodleScatter, DoodleDivider } from './Doodle';

export default function ProjectModal({ project, onClose }) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  // Lock the page behind the modal only while it is open, and pause Lenis
  // (the smooth-scroll hijacker) so wheel/touch scroll the panel natively
  // instead of being swallowed / scrolling the locked page behind it.
  // Everything is restored on close/unmount.
  useEffect(() => {
    if (!project) return undefined;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.classList.add('project-modal-open');
    window.__lenis?.stop();
    const onKey = (e) => { if (e.key === 'Escape') onCloseRef.current(); };
    window.addEventListener('keydown', onKey);
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.classList.remove('project-modal-open');
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        className="fixed inset-0 z-[70] h-dvh bg-ink/75 backdrop-blur-md flex justify-end overflow-y-auto overflow-x-hidden overscroll-contain"
        onClick={onClose}
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 280 }}
          style={{ willChange: 'transform' }}
          data-lenis-prevent
          className="relative w-full max-w-3xl min-w-0 h-full max-h-dvh bg-paper text-ink px-5 pb-5 sm:px-8 sm:pb-8 md:px-14 md:pb-14 flex flex-col overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <DoodleScatter items={[
            ['star', 'top-32 right-2 w-7 h-7 text-pop -rotate-12 hidden md:block'],
            ['spiral', 'top-[52%] left-1 w-8 h-8 text-pop/70 hidden lg:block'],
            ['heart', 'bottom-32 right-2 w-6 h-6 text-pop rotate-6 hidden md:block'],
            ['dots', 'bottom-12 left-2 w-9 h-9 text-popcyan/50 hidden lg:block'],
          ]} />
          {/* Header */}
          <div>
            <div className="sticky top-0 z-20 -mx-5 px-5 sm:-mx-8 sm:px-8 md:-mx-14 md:px-14 pt-5 sm:pt-8 md:pt-14 pb-6 bg-paper/95 backdrop-blur-md flex justify-between items-center border-b border-ink/15 text-xs font-mono text-ink-soft">
              <span className="flex items-center gap-2">PROJECT CASE STUDY <Doodle name="pencil" className="w-5 h-5 text-pop -rotate-6" /></span>
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ scale: 1.12, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                aria-label="Close project modal"
                className="p-2.5 rounded-full bg-pop text-white hover:bg-popcyan hover:text-ink transition-colors shadow-lg cursor-pointer select-none"
              >
                <Aricon icon={iconClose} size={18} />
              </motion.button>
            </div>

            {/* Project Title & Category */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 mb-6"
            >
              <span className="font-mono text-sm font-semibold text-ink-soft">{project.code} — {project.year}</span>
              <h2 className="text-4xl md:text-6xl font-extrabold font-display tracking-tight break-words text-ink mt-2">
                {project.title} <Doodle name="sparkles" className="inline-block align-baseline w-8 h-8 md:w-11 md:h-11 text-pop" />
              </h2>
              <p className="text-base md:text-lg font-medium text-ink-soft mt-3 break-words">
                {project.category}
              </p>
            </motion.div>

            {/* Project Mockup Hero Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.22, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-full aspect-[8/3] rounded-lg overflow-hidden border border-ink/15 shadow-md my-8 group bg-black"
            >
              {(project.banner || project.thumbnail) ? (
                <img src={project.banner || project.thumbnail} alt={`${project.title} banner`} width="1600" height="600" className="block w-full h-full max-w-full object-contain object-center" />
              ) : (
                <Illustration name={project.illustration} title={`${project.title} illustration`} className="w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out gpu-accelerated" />
              )}
              <Doodle name="star" className="absolute top-2 right-2 z-0 w-6 h-6 text-pop-light opacity-50 -rotate-12" />
            </motion.div>

            {/* Project Overview */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6 py-6 border-y border-ink/15"
            >
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-soft flex items-center gap-2">Overview &amp; Architecture <Doodle name="eye" className="w-6 h-6 text-pop" /></h3>
              <p className="text-base md:text-xl font-medium leading-relaxed text-ink">
                {project.description}
              </p>
            </motion.div>

            {/* Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 min-w-0 [&>*]:min-w-0 [&_span]:break-words py-8 border-b border-ink/15 text-xs font-mono">
              <div>
                <span className="text-ink-soft block mb-1">DOMAIN</span>
                <span className="font-bold text-ink text-sm">{project.client}</span>
              </div>
              <div>
                <span className="text-ink-soft block mb-1">ROLE</span>
                <span className="font-bold text-ink text-sm">{project.role}</span>
              </div>
              <div>
                <span className="text-ink-soft block mb-1">YEAR</span>
                <span className="font-bold text-ink text-sm">{project.year}</span>
              </div>
            </div>

            {/* Key Deliverables */}
            <div className="py-8">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-soft mb-4 flex items-center gap-2">Key Deliverables <Doodle name="check" className="w-6 h-6 text-pop" /></h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium">
                {project.deliverables?.map((item, idx) => (
                  <motion.li 
                    key={idx} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.05, duration: 0.4 }}
                    className="flex items-center gap-2 text-ink"
                  >
                    <Aricon icon={iconCheck} size={16} className="text-pop shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-auto pt-8 border-t border-ink/15 flex flex-wrap justify-between items-center gap-4">
            <span className="font-mono text-xs text-ink-soft flex items-center gap-2"><Doodle name="heart" className="w-5 h-5 text-pop" /> © 2026 Aniruth Reddy</span>
            <div className="flex flex-wrap items-center gap-3 max-w-full min-w-0">
              {project.caseStudy && (
                <motion.a href={project.caseStudy} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-3 rounded-full bg-popcyan text-ink font-mono text-xs font-extrabold flex items-center gap-2 hover:bg-pop hover:text-white transition-colors cursor-pointer select-none">
                  <span>CASE STUDY</span><Aricon icon={iconArrowUpRight} size={15} morph={{ states: { hover: iconExternalLink } }} />
                </motion.a>
              )}
              {project.downloads?.map((d) => (
                <motion.a key={d.label} href={d.href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={d.primary ? 'px-6 py-3 rounded-full pop-btn font-mono text-xs font-extrabold flex items-center gap-2 transition-all cursor-pointer select-none' : 'px-5 py-3 rounded-full border border-pop/50 text-ink font-mono text-xs font-bold flex items-center gap-2 hover:bg-pop hover:text-white transition-colors cursor-pointer select-none'}>
                  {d.primary && <Aricon icon={iconDownload} size={15} />}<span>{d.label.toUpperCase()}</span>
                </motion.a>
              ))}
              {project.github && (
                <motion.a href={project.github} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-5 py-3 rounded-full border border-pop/50 text-ink font-mono text-xs font-bold flex items-center gap-2 hover:bg-pop hover:text-white transition-colors cursor-pointer select-none">
                  <FaGithub size={15} /><span>VIEW CODE</span>
                </motion.a>
              )}
              {!project.downloads && project.live && (
                <motion.a href={project.live} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-3 rounded-full bg-popcyan text-ink font-mono text-xs font-extrabold flex items-center gap-2 hover:bg-pop hover:text-white transition-colors cursor-pointer select-none">
                  <span>LIVE DEMO</span><Aricon icon={iconArrowUpRight} size={16} morph={{ states: { hover: iconExternalLink } }} />
                </motion.a>
              )}
            </div>
          </div>
          <DoodleDivider className="pt-10" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
