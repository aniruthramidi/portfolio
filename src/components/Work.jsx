import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import ProjectModal from './ProjectModal';
import Illustration from './Illustration';
import { projects } from '../data/projects';

const showcaseProjects = projects.filter((p) => p.tier !== 'mini');
const miniProjects = projects.filter((p) => p.tier === 'mini');

function DownloadButtons({ project }) {
  if (!project.downloads?.length) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-2" onClick={(e) => e.stopPropagation()}>
      {project.downloads.map((d) => (
        <a
          key={d.label}
          href={d.href}
          target="_blank"
          rel="noopener noreferrer"
          className={d.primary
            ? 'inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cyan-400 text-black font-mono text-xs md:text-sm font-extrabold hover:bg-cyan-300 hover:scale-105 active:scale-95 transition-all shadow-[0_0_24px_rgba(34,211,238,0.35)]'
            : 'inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-paper/30 text-paper font-mono text-xs font-bold hover:bg-paper hover:text-ink transition-colors'}
        >
          {d.primary && <Download size={15} />}
          <span>{d.label}</span>
        </a>
      ))}
    </div>
  );
}

export default function Work() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [tab, setTab] = useState('showcase');

  return (
    <section id="work" aria-label="Selected Work" className="relative bg-paper text-ink py-24 px-6 md:px-12 grid-lines">
      <div className="flex justify-between items-start pb-8 border-b border-ink/20 text-xs font-mono tracking-widest text-ink-soft uppercase">
        <span>{tab === 'showcase' ? 'PROJECT SHOWCASE' : 'MINI PROJECTS'}</span>
        <span>03 / 07</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-b border-ink/20 text-sm md:text-base font-medium text-ink-soft">
        <p>engineered with precision.<br />driven by user impact.</p>
        <p className="md:text-center">only the strongest work,<br />showcased big</p>
        <p className="md:text-right">smaller builds live<br />under mini projects</p>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex justify-center" role="tablist" aria-label="Project categories">
        <div className="inline-flex p-1.5 rounded-full border border-ink/20 bg-paper shadow-sm">
          {[
            { id: 'showcase', label: `Showcase (${showcaseProjects.length})` },
            { id: 'mini', label: `Mini Projects (${miniProjects.length})` },
          ].map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`px-5 md:px-7 py-2.5 rounded-full font-mono text-xs md:text-sm font-bold transition-all cursor-pointer ${tab === t.id ? 'bg-ink text-paper shadow' : 'text-ink-soft hover:text-ink'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'showcase' ? (
          <motion.div
            key="showcase"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="my-14 flex flex-col gap-16"
          >
            {showcaseProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                style={{ willChange: 'transform' }}
                onClick={() => setSelectedProject(project)}
                className="group relative cursor-pointer border border-ink/20 bg-ink text-paper rounded-xl overflow-hidden shadow-lg hover:border-ink/60 transition-colors duration-500 gpu-accelerated select-none"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-10 items-center">
                  <div className="lg:col-span-7 overflow-hidden rounded-lg border border-paper/15 relative h-64 md:h-96 bg-black">
                    {(project.banner || project.thumbnail) ? (
                      <img
                        src={project.banner || project.thumbnail}
                        alt={`${project.title} banner`}
                        width="1600"
                        height="600"
                        loading={index === 0 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] gpu-accelerated"
                      />
                    ) : (
                      <>
                        <Illustration name={project.illustration} title={`${project.title} illustration`} className="w-full h-full group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] gpu-accelerated" />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                      </>
                    )}
                    {!(project.banner || project.thumbnail) && (
                      <div className="absolute top-4 left-4 font-mono text-xl md:text-3xl font-extrabold text-paper bg-ink/80 px-3 py-1 rounded border border-paper/20 group-hover:scale-105 transition-transform duration-300">
                        {project.code}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between h-full py-2">
                    <div>
                      <div className="flex justify-between items-center text-xs font-mono text-paper-soft mb-2">
                        <span>{project.year}</span>
                        <span className="flex items-center gap-1 group-hover:text-paper transition-colors">
                          VIEW CASE STUDY <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 ease-out" />
                        </span>
                      </div>
                      <h3 className="text-3xl md:text-5xl font-extrabold font-display tracking-tight text-paper group-hover:text-paper-soft transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-xs md:text-sm font-medium text-paper-soft mt-3 line-clamp-2">
                        {project.category}
                      </p>
                      <DownloadButtons project={project} />
                    </div>
                    <div className="mt-8 pt-6 border-t border-paper/15 flex justify-between items-center text-xs font-mono text-paper-soft">
                      <span>{project.client}</span>
                      <span className="px-3 py-1 rounded-full border border-paper/30 text-paper group-hover:bg-paper group-hover:text-ink transition-colors duration-300">
                        DETAILS ↘
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="mini"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="my-14"
          >
            <p className="text-center text-sm font-mono text-ink-soft mb-8">Small builds, experiments &amp; learning projects — not showcased, just listed.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {miniProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group text-left border border-ink/15 bg-paper rounded-xl overflow-hidden hover:border-ink/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer shadow-sm"
                >
                  <div className="h-32 bg-black overflow-hidden">
                    {project.banner ? (
                      <img src={project.banner} alt={`${project.title} banner`} width="1600" height="600" loading="lazy" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <Illustration name={project.illustration} title={`${project.title} illustration`} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-center text-[11px] font-mono text-ink-soft">
                      <span>{project.code} · {project.year}</span>
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold font-display tracking-tight text-ink">{project.title}</h3>
                    <p className="mt-1 text-xs font-medium text-ink-soft line-clamp-2">{project.category}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-center pt-8">
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            if (window.__lenis) {
              window.__lenis.scrollTo('#contact', { duration: 1.2 });
            } else {
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-ink text-paper font-mono text-sm md:text-base font-bold hover:bg-ink/80 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer shadow-md"
        >
          <span>LET'S BUILD SOMETHING TOGETHER</span>
          <ArrowUpRight className="group-hover:rotate-45 transition-transform duration-300 ease-out" size={18} />
        </a>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
