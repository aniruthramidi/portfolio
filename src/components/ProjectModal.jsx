import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Check, Download } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Illustration from './Illustration';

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
          className="w-full max-w-3xl min-w-0 h-full max-h-dvh bg-paper text-ink px-5 pb-5 sm:px-8 sm:pb-8 md:px-14 md:pb-14 flex flex-col overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div>
            <div className="sticky top-0 z-20 -mx-5 px-5 sm:-mx-8 sm:px-8 md:-mx-14 md:px-14 pt-5 sm:pt-8 md:pt-14 pb-6 bg-paper/95 backdrop-blur-md flex justify-between items-center border-b border-ink/15 text-xs font-mono text-ink-soft">
              <span>PROJECT CASE STUDY</span>
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ scale: 1.12, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                aria-label="Close project modal"
                className="p-2.5 rounded-full bg-ink text-paper transition-colors cursor-pointer select-none"
              >
                <X size={18} />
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
                {project.title}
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
            </motion.div>

            {/* Project Overview */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6 py-6 border-y border-ink/15"
            >
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-soft">Overview &amp; Architecture</h3>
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
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-soft mb-4">Key Deliverables</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium">
                {project.deliverables?.map((item, idx) => (
                  <motion.li 
                    key={idx} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.05, duration: 0.4 }}
                    className="flex items-center gap-2 text-ink"
                  >
                    <Check size={16} className="text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-auto pt-8 border-t border-ink/15 flex flex-wrap justify-between items-center gap-4">
            <span className="font-mono text-xs text-ink-soft">© 2026 Aniruth Reddy</span>
            <div className="flex flex-wrap items-center gap-3 max-w-full min-w-0">
              {project.downloads?.map((d) => (
                <motion.a key={d.label} href={d.href} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={d.primary ? 'px-6 py-3 rounded-full bg-cyan-400 text-black font-mono text-xs font-extrabold flex items-center gap-2 hover:bg-cyan-300 transition-colors cursor-pointer select-none shadow-[0_0_20px_rgba(34,211,238,0.35)]' : 'px-5 py-3 rounded-full border border-ink/30 text-ink font-mono text-xs font-bold flex items-center gap-2 hover:bg-ink/5 transition-colors cursor-pointer select-none'}>
                  {d.primary && <Download size={15} />}<span>{d.label.toUpperCase()}</span>
                </motion.a>
              ))}
              {project.github && (
                <motion.a href={project.github} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-5 py-3 rounded-full border border-ink/30 text-ink font-mono text-xs font-bold flex items-center gap-2 hover:bg-ink/5 transition-colors cursor-pointer select-none">
                  <FaGithub size={15} /><span>VIEW CODE</span>
                </motion.a>
              )}
              {!project.downloads && project.live && (
                <motion.a href={project.live} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-3 rounded-full bg-ink text-paper font-mono text-xs font-bold flex items-center gap-2 hover:bg-ink/80 transition-colors cursor-pointer select-none">
                  <span>LIVE DEMO</span><ArrowUpRight size={16} />
                </motion.a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
