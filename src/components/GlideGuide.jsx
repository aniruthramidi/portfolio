import React, { useEffect, useRef, useState } from 'react';
import Doodle from './Doodle';

/* One hand-drawn Dacovo cube character that glides down a dashed route
   in the left margin as you scroll the whole page. Its accessory doodle
   transforms per section; progress dots mark each section on the route.
   Decorative only: pointer-events-none, aria-hidden, never over content
   (left rail on lg+, tiny bottom-left badge below that). Colour is
   var(--pop): cobalt in light mode, cyan in dark mode.
   Scroll is read from window.scrollY in a rAF loop (Lenis scrolls the
   native window, so this stays in sync) and lerped for smoothness;
   transforms are written straight to the DOM, no per-frame re-render. */

const STOPS = [
  { id: 'top', icon: 'cube' },
  { id: 'about', icon: 'pencil' },
  { id: 'work', icon: 'package' },
  { id: 'services', icon: 'bolt' },
  { id: 'meaning', icon: 'bulb' },
  { id: 'vision', icon: 'eye' },
  { id: 'ideas', icon: 'sparkles' },
  { id: 'skills', icon: 'code' },
  { id: 'journey', icon: 'plane' },
  { id: 'notes', icon: 'chat' },
  { id: 'contact', icon: 'heart' },
];

/* Sketchy parcel-cube character: cube body, tape cross, smiley face,
   little feet. Accessory doodle rides at its top-right. */
function CubeCharacter({ icon }) {
  return (
    <div className="glide-bob relative h-full w-full text-pop">
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        focusable="false"
        className="h-full w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* cube body */}
        <path d="M50 10 L86 29 L84 70 L50 90 L15 69 L16 28 Z" />
        <path d="M16 28 L50 47 L86 29 M50 47 L50 90" opacity=".55" />
        {/* tape cross on top face */}
        <path d="M33 19 L67 37 M33 37 L67 19" opacity=".5" />
        {/* face */}
        <circle cx="38" cy="60" r="2.6" fill="currentColor" stroke="none" />
        <circle cx="62" cy="60" r="2.6" fill="currentColor" stroke="none" />
        <path d="M41 70 C46 75 54 75 59 70" />
        {/* red accent detail: cheeks + tiny heart */}
        <g stroke="#ff2e2e">
          <path d="M27 66 l6 2 M27 71 l6 1 M67 68 l6 -2 M67 72 l6 -1" opacity=".85" />
          <path d="M50 84 c-4 -3 -5 -6 -3 -8 c1.4 -1.4 3 -0.6 3 1 c0 -1.6 1.6 -2.4 3 -1 c2 2 1 5 -3 8 Z" fill="#ff2e2e" stroke="none" />
        </g>
        {/* feet */}
        <path d="M32 92 l-4 6 M68 92 l4 6" opacity=".8" />
      </svg>
      {/* transforming accessory */}
      <span key={icon} className="glide-pop absolute -top-4 left-1/2 -ml-2.5 block">
        <Doodle name={icon} className="h-5 w-5 text-pop" />
      </span>
    </div>
  );
}

export default function GlideGuide() {
  const trackRef = useRef(null);
  const charRef = useRef(null);
  const fillRef = useRef(null);
  const badgeRef = useRef(null);
  const [active, setActive] = useState(0);
  const [dots, setDots] = useState(() => STOPS.map((_, i) => i / (STOPS.length - 1)));

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let shown = -1; // lerped progress currently painted
    let lastY = window.scrollY;
    let tilt = 0;

    const measureDots = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      setDots(
        STOPS.map(({ id }) => {
          const el = document.getElementById(id);
          if (!el) return 0;
          const top = el.getBoundingClientRect().top + window.scrollY;
          return Math.min(1, Math.max(0, (top - window.innerHeight * 0.4) / max));
        }),
      );
    };

    const paint = (p, rot) => {
      const track = trackRef.current;
      const char = charRef.current;
      if (track && char) {
        const travel = Math.max(0, track.offsetHeight - char.offsetHeight);
        char.style.transform = `translate3d(0, ${(p * travel).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      if (badgeRef.current) badgeRef.current.style.transform = `rotate(${rot.toFixed(2)}deg)`;
    };

    const frame = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      // velocity tilt, eased back to rest
      const v = window.scrollY - lastY;
      lastY = window.scrollY;
      tilt += (Math.max(-14, Math.min(14, v * 0.35)) - tilt) * 0.12;

      if (shown < 0 || reduced) shown = target;
      else shown += (target - shown) * 0.14;
      if (Math.abs(target - shown) < 0.0004) shown = target;

      const sway = reduced ? 0 : Math.sin(shown * Math.PI * 10) * 6;
      paint(shown, sway + tilt);

      // active section = last stop whose top passed 40% of viewport
      let idx = 0;
      STOPS.forEach(({ id }, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) idx = i;
      });
      setActive((prev) => (prev === idx ? prev : idx));

      rafId = requestAnimationFrame(frame);
    };

    measureDots();
    const settle = setTimeout(measureDots, 600); // after preloader/fonts
    window.addEventListener('resize', measureDots);
    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(settle);
      window.removeEventListener('resize', measureDots);
    };
  }, []);

  return (
    <div aria-hidden="true" className="glide-guide pointer-events-none">
      {/* Desktop rail: dashed route + progress fill + section dots */}
      <div
        ref={trackRef}
        className="fixed top-[15vh] bottom-[15vh] left-2 z-30 hidden w-10 lg:block"
      >
        {/* dashed route */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-pop/35" />
        {/* travelled route */}
        <div
          ref={fillRef}
          className="absolute top-0 bottom-0 left-1/2 w-[3px] origin-top -translate-x-1/2 rounded bg-pop/80"
          style={{ transform: 'scaleY(0)' }}
        />
        {/* progress dots, placed at each section's real scroll position */}
        {dots.map((d, i) => (
          <span
            key={STOPS[i].id}
            className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-300 ${
              i === active
                ? 'h-3.5 w-3.5 border-pop bg-pop'
                : i % 4 === 3
                  ? `h-2.5 w-2.5 border-[#ff2e2e] ${i < active ? 'bg-[#ff2e2e]/70' : 'bg-paper'}`
                  : i < active
                    ? 'h-2.5 w-2.5 border-pop bg-pop/50'
                    : 'h-2.5 w-2.5 border-pop/50 bg-paper'
            }`}
            style={{ top: `${(d * 100).toFixed(2)}%` }}
          />
        ))}
        {/* the gliding character */}
        <div ref={charRef} className="absolute top-0 left-1/2 -ml-5 h-10 w-10 will-change-transform">
          <CubeCharacter icon={STOPS[active].icon} />
        </div>
      </div>

      {/* Mobile / tablet: tiny badge in the bottom-left corner */}
      <div className="fixed bottom-5 left-5 z-30 lg:hidden">
        <div
          ref={badgeRef}
          className="h-11 w-11 rounded-full border-2 border-pop/60 bg-paper/80 p-1.5 shadow-[3px_3px_0_var(--pop-shadow-soft)] backdrop-blur-sm will-change-transform"
        >
          <CubeCharacter icon={STOPS[active].icon} />
        </div>
      </div>
    </div>
  );
}
