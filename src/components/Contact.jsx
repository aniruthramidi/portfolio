import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import Doodle, { DoodleScatter, DoodleDivider } from './Doodle';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = 'aniruthreddy1@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const socials = [
    { name: 'Git / Hub', href: 'https://github.com/aniruthramidi' },
    { name: 'Dacovo / PWA', href: 'https://trackly-pwa.vercel.app' },
    { name: 'Dacovo / Download', href: 'https://github.com/aniruthramidi/XkargO/releases/tag/v1.1.0' },
    { name: 'Mail / Direct', href: 'mailto:aniruthreddy1@gmail.com' },
  ];

  return (
    <section id="contact" aria-label="Contact" className="relative bg-paper text-ink pt-24 pb-12 px-6 md:px-12 grid-lines overflow-hidden flex flex-col justify-between min-h-screen">
      <DoodleScatter items={[
        ['rocket', 'top-24 right-8 w-12 h-12 text-rose-500 rotate-6 hidden md:block'],
        ['sun', 'top-[36%] left-5 w-12 h-12 text-amber-500 hidden lg:block'],
        ['flower', 'bottom-36 right-6 w-11 h-11 text-violet-500 hidden md:block'],
        ['chat', 'bottom-48 left-[38%] w-10 h-10 text-cyan-600 -rotate-6 hidden xl:block'],
        ['sparkles', 'top-32 left-[42%] w-9 h-9 text-rose-500 hidden lg:block'],
        ['wave', 'bottom-24 left-8 w-24 h-10 text-cyan-600/60 hidden md:block'],
      ]} />
      {/* Top Section Header */}
      <div className="flex justify-between items-start pb-8 border-b border-ink/20 text-xs font-mono tracking-widest text-ink-soft uppercase">
        <span className="flex items-center gap-2">CONTACT &amp; COLLABORATION <Doodle name="plane" className="w-6 h-6 text-cyan-600 -rotate-6" /></span>
        <span>07 / 07</span>
      </div>

      <div className="py-16 md:py-24 my-auto">
        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-2xl md:text-5xl font-medium tracking-tight text-ink max-w-3xl leading-snug"
        >
          Let's build something remarkable together <Doodle name="plane" className="inline-block align-middle w-10 h-10 md:w-14 md:h-14 text-cyan-600 -rotate-6" />
        </motion.p>

        {/* Email Copy Box with Tactile Spring Feedback */}
        <div className="mt-10 mb-16 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <motion.button
            type="button"
            onClick={handleCopy}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="group flex items-center gap-4 text-2xl sm:text-4xl md:text-6xl font-extrabold font-display tracking-tight text-ink hover:text-ink-soft transition-colors cursor-pointer text-left select-none break-all"
          >
            <span>{email}</span>
            <span className="p-3.5 rounded-full bg-ink text-paper text-base group-hover:scale-110 transition-transform duration-300 shadow-md shrink-0">
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="checked"
                    initial={{ scale: 0.4, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0.4, rotate: 45 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                    className="inline-block"
                  >
                    <Check size={22} className="text-emerald-400" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-block"
                  >
                    <Copy size={22} />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </motion.button>

          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, scale: 0.85, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.85, x: -5 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="font-mono text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-300 px-3.5 py-1.5 rounded-full shadow-sm"
              >
                COPIED TO CLIPBOARD!
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Social Links List with Butter-Smooth Gliding Arrows */}
        <div className="pt-12 border-t border-ink/20 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm font-mono font-semibold">
          {socials.map((social) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="group flex items-center gap-1 text-ink-soft hover:text-ink transition-colors select-none"
            >
              <Doodle name={{ 'Git / Hub': 'code', 'Dacovo / PWA': 'phone', 'Dacovo / Download': 'package', 'Mail / Direct': 'plane' }[social.name] || 'star'} className="w-6 h-6 text-cyan-600 group-hover:-rotate-12 transition-transform" />
              <span>[ {social.name} ]</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </motion.a>
          ))}
        </div>
      </div>

      <DoodleDivider className="pb-10" />
      {/* Footer */}
      <div className="relative pt-8 border-t border-ink/20 flex flex-wrap justify-between items-center gap-3 text-xs font-mono text-ink-soft">
        <span className="flex items-center gap-2"><Doodle name="star" className="w-5 h-5 text-amber-500 -rotate-12" /> © 2026 Aniruth Reddy</span>
        <span className="hidden sm:flex items-center gap-3" aria-hidden="true">
          <Doodle name="heart" className="w-5 h-5 text-rose-500" />
          <Doodle name="coffee" className="w-6 h-6 text-amber-600" />
          <Doodle name="music" className="w-5 h-5 text-violet-500" />
        </span>
        <span className="flex items-center gap-2">Dacovo — Every parcel, tracked. <Doodle name="package" className="w-6 h-6 text-cyan-600" /></span>
      </div>
    </section>
  );
}
