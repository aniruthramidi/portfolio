import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import SkipToContent from './components/SkipToContent';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Studio from './components/Studio';
import Work from './components/Work';
import Services from './components/Services';
import Meaning from './components/Meaning';
import Vision from './components/Vision';
import Ideas from './components/Ideas';
import Contact from './components/Contact';
import { SkillsGithub, Timeline, Notes, CursorTrail } from './components/Extras';
import BackToTop from './components/BackToTop';
import GlideGuide from './components/GlideGuide';
import { AdminPanel } from './components/AdminPanel';
import './index.css';

export default function App() {
  const [isAdminView, setIsAdminView] = useState(() => window.location.hash === '#admin');

  // Monitor url hash changes for #admin panel access
  useEffect(() => {
    const handleHash = () => {
      setIsAdminView(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  useEffect(() => {
    if (isAdminView) return;

    // Initialize Lenis with calibrated butter-smooth inertia physics
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      infinite: false,
    });

    // Expose lenis instance globally for smooth programmatic navigation
    window.__lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [isAdminView]);

  if (isAdminView) {
    return <AdminPanel />;
  }

  return (
    <div className="relative bg-paper text-ink selection:bg-pop selection:text-white font-sans">
      {/* Accessibility Skip Link */}
      <SkipToContent />

      {/* Interactive Kinetic Preloader Screen */}
      <Preloader />

      {/* Fixed Navbar & Menu Drawer */}
      <Navbar />

      {/* Main Page Sections */}
      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        <Hero />
        <Studio />
        <Work />
        <Services />
        <Meaning />
        <Vision />
        <Ideas />
        <SkillsGithub />
        <Timeline />
        <Notes />
        <Contact />
      </main>

      {/* Hand-drawn cube gliding down the margin through every section */}
      <GlideGuide />

      {/* Subtle cursor doodle trail (desktop fine-pointer only) */}
      <CursorTrail />

      {/* Butter-Smooth Scroll To Top */}
      <BackToTop />
    </div>
  );
}
