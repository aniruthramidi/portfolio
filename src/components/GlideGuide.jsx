import React, { useEffect, useRef, useState } from 'react';
import Doodle from './Doodle';

/* Interactive gliding guide: one expressive hand-drawn Dacovo cube
   character travels down a dashed route in the left margin as you scroll.
   Its face, brows, mouth and accessory change per section; its pupils
   follow the cursor and it blinks. Hover / tap it and it jumps with a
   speech bubble naming the section; the route dots are clickable
   section links and the rail itself can be dragged to scrub the page.
   It stays in the margin (left rail on lg+, small badge below that) so
   it never sits over text. Colour is var(--pop): cobalt in light mode,
   cyan in dark mode, with red cheek / heart accents.
   Scroll is read from window.scrollY in a rAF loop (Lenis scrolls the
   native window, so this stays in sync) and lerped for smoothness;
   transforms are written straight to the DOM, no per-frame re-render. */

const STOPS = [
  { id: 'top', label: 'Home', icon: 'cube', face: 'wave', phrase: 'Hey! Scroll with me' },
  { id: 'about', label: 'Profile', icon: 'pencil', face: 'thinking', phrase: 'Hmm, who is Aniruth?' },
  { id: 'work', label: 'Work', icon: 'package', face: 'sunglasses', phrase: 'The good stuff' },
  { id: 'services', label: 'Services', icon: 'bolt', face: 'determined', phrase: 'Let’s build it' },
  { id: 'meaning', label: 'Philosophy', icon: 'bulb', face: 'zen', phrase: 'Breathe. Think.' },
  { id: 'vision', label: 'Vision', icon: 'eye', face: 'star', phrase: 'Eyes on the future' },
  { id: 'ideas', label: 'Ideas', icon: 'sparkles', face: 'excited', phrase: 'Ooh, ideas!' },
  { id: 'skills', label: 'Skills', icon: 'code', face: 'focused', phrase: 'Focus mode: on' },
  { id: 'journey', label: 'Journey', icon: 'plane', face: 'travel', phrase: 'Next stop…' },
  { id: 'notes', label: 'Notes', icon: 'chat', face: 'curious', phrase: 'Wait, tell me more' },
  { id: 'contact', label: 'Contact', icon: 'heart', face: 'love', phrase: 'Say hello!' },
];

const RED = '#ff2e2e';

/* Pupils that follow the cursor: --eye-x / --eye-y are set on the guide
   root from pointermove, so both the rail character and the mobile
   badge look the same way without re-rendering. */
function Pupils({ r = 3.4, dy = 0 }) {
  return (
    <g className="glide-pupils">
      <circle cx="43" cy={68 + dy} r={r} fill="currentColor" stroke="none" />
      <circle cx="71" cy={68 + dy} r={r} fill="currentColor" stroke="none" />
      <circle cx={44.3} cy={66.7 + dy} r="1.1" fill="#fff" stroke="none" />
      <circle cx={72.3} cy={66.7 + dy} r="1.1" fill="#fff" stroke="none" />
    </g>
  );
}

function EyeWhites({ rx = 8.5, ry = 9.5 }) {
  return (
    <>
      <ellipse cx="43" cy="68" rx={rx} ry={ry} fill="#fff" />
      <ellipse cx="71" cy="68" rx={rx} ry={ry} fill="#fff" />
    </>
  );
}

function StarEye({ cx, cy }) {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? 10 : 4.4;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return <polygon points={pts.join(' ')} fill="currentColor" stroke="none" className="glide-twinkle" />;
}

function HeartEye({ cx, cy }) {
  return (
    <path
      d={`M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 9} ${cy - 8} ${cx - 4.5} ${cy - 8} C${cx - 1.5} ${cy - 8} ${cx} ${cy - 5} ${cx} ${cy - 3.5} C${cx} ${cy - 5} ${cx + 1.5} ${cy - 8} ${cx + 4.5} ${cy - 8} C${cx + 9} ${cy - 8} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z`}
      fill={RED}
      stroke="none"
      className="glide-heartbeat"
    />
  );
}

/* Face per section: brows + eyes + mouth (+ props like glasses, cap,
   headband). Coordinates sit on the cube's front face (x 24–90). */
function Face({ face }) {
  switch (face) {
    case 'wave': // hero — happy, waving (arm is drawn in CubeCharacter)
      return (
        <>
          <path d="M35 55 C39 51 47 51 51 55 M63 55 C67 51 75 51 79 55" />
          <g className="glide-blink"><EyeWhites /><Pupils /></g>
          <path d="M46 83 C50 92 64 92 68 83 C62 87 52 87 46 83 Z" fill={RED} opacity=".85" />
        </>
      );
    case 'thinking': // profile — glasses, one brow up, hand on chin
      return (
        <>
          <path d="M35 53 C40 50 47 50 51 53 M63 57 C67 55 75 55 79 57" />
          <g className="glide-blink"><EyeWhites rx="7.5" ry="8.5" /><Pupils r="3" dy="-1" /></g>
          <circle cx="43" cy="68" r="13" />
          <circle cx="71" cy="68" r="13" />
          <path d="M56 66 C58 64 56 64 58 66 M30 64 L24 60 M84 64 L90 60" />
          <path d="M48 88 C53 85 58 90 63 87" />
        </>
      );
    case 'sunglasses': // work — proud shades + smirk
      return (
        <>
          <path d="M29 58 h26 a4 4 0 0 1 4 4 v6 a8 8 0 0 1 -8 8 h-12 a8 8 0 0 1 -8 -8 Z" fill="currentColor" />
          <path d="M59 58 h26 a4 4 0 0 1 4 4 v6 a8 8 0 0 1 -8 8 h-12 a8 8 0 0 1 -8 -8 Z" fill="currentColor" transform="translate(-4 0)" />
          <path d="M55 62 h4" stroke={RED} strokeWidth="5" />
          <path d="M35 62 l7 9 M64 62 l7 9" stroke="#fff" opacity=".75" />
          <path d="M47 87 C54 91 63 90 68 84" />
          <path d="M84 50 l1.8 4.6 4.6 1.8 -4.6 1.8 L84 63 l-1.8 -4.6 -4.6 -1.8 4.6 -1.8 Z" fill={RED} stroke="none" />
        </>
      );
    case 'determined': // services — red headband, angled brows, grit teeth
      return (
        <>
          <path d="M24 47 C42 42 72 42 90 47 L90 56 C72 51 42 51 24 56 Z" fill={RED} stroke="none" opacity=".92" />
          <path d="M90 50 C98 48 102 54 100 62 M90 55 C96 56 98 62 95 68" stroke={RED} />
          <path d="M34 60 L52 66 M80 60 L62 66" strokeWidth="5.5" />
          <g className="glide-blink"><EyeWhites rx="8" ry="7" /><Pupils r="3.2" /></g>
          <rect x="46" y="82" width="22" height="9" rx="3" fill="#fff" />
          <path d="M52 82 v9 M57 82 v9 M62 82 v9 M46 86.5 h22" opacity=".65" />
        </>
      );
    case 'zen': // philosophy — closed calm eyes, tiny o mouth, sprout
      return (
        <>
          <path d="M57 34 C57 27 54 23 48 21 C48 28 52 32 57 34 C57 26 61 21 68 20 C68 28 63 33 57 34" stroke="#2fbf71" />
          <path d="M35 56 C40 53 47 53 51 56 M63 56 C67 53 74 53 79 56" opacity=".7" />
          <path d="M34 68 C39 74 47 74 52 68 M62 68 C67 74 75 74 80 68" strokeWidth="5" />
          <circle cx="57" cy="86" r="4" />
          <path d="M30 82 l5 2 M84 82 l-5 2" stroke={RED} opacity=".7" />
        </>
      );
    case 'star': // vision — star eyes, big grin
      return (
        <>
          <path d="M35 52 C40 48 47 48 51 52 M63 52 C67 48 74 48 79 52" />
          <StarEye cx={43} cy={68} />
          <StarEye cx={71} cy={68} />
          <path d="M44 82 C49 93 65 93 70 82 C62 87 52 87 44 82 Z" fill={RED} opacity=".85" />
        </>
      );
    case 'excited': // ideas — wide eyes, raised brows, open smile
      return (
        <>
          <path d="M34 51 C39 46 48 46 52 51 M62 51 C66 46 75 46 80 51" />
          <g className="glide-blink"><EyeWhites rx="9.5" ry="11" /><Pupils r="4" dy="-1" /></g>
          <path d="M45 82 C48 94 66 94 69 82 C61 88 53 88 45 82 Z" fill={RED} opacity=".9" />
          <path d="M28 58 l-5 -5 M86 58 l5 -5" stroke={RED} />
        </>
      );
    case 'focused': // skills — square glasses, flat mouth, code brackets
      return (
        <>
          <path d="M35 57 h16 M63 57 h16" strokeWidth="5" />
          <g className="glide-blink"><EyeWhites rx="7" ry="7.5" /><Pupils r="2.8" /></g>
          <rect x="30" y="56" width="26" height="24" rx="5" />
          <rect x="58" y="56" width="26" height="24" rx="5" />
          <path d="M56 66 h2 M30 62 L24 58 M84 62 L90 58" />
          <path d="M48 88 h18" strokeWidth="5" />
          <path d="M33 94 l-6 5 6 5 M81 94 l6 5 -6 5" stroke={RED} opacity=".9" />
        </>
      );
    case 'travel': // journey — cap, scarf, looking ahead
      return (
        <>
          <path d="M28 52 C30 38 44 31 57 31 C70 31 84 38 86 52 Z" fill="currentColor" opacity=".92" />
          <path d="M24 54 C44 48 72 48 92 54 C72 59 44 59 24 54 Z" fill={RED} stroke="none" opacity=".92" />
          <circle cx="57" cy="32" r="3.4" fill={RED} stroke="none" />
          <g className="glide-blink"><EyeWhites /><Pupils /></g>
          <path d="M46 84 C51 90 63 90 68 84" />
          <path d="M30 98 C46 103 68 103 84 98 L84 104 C68 109 46 109 30 104 Z" fill={RED} stroke="none" opacity=".85" />
        </>
      );
    case 'curious': // notes — one brow way up, uneven eyes, small o
      return (
        <>
          <path d="M34 50 C39 46 48 46 52 50 M63 59 C67 57 75 57 79 59" />
          <g className="glide-blink"><EyeWhites rx="9" ry="10.5" /><Pupils r="3.6" dy="-1.5" /></g>
          <circle cx="63" cy="87" r="4.4" />
          <path d="M84 44 c-1 -5 7 -6 7 -1 c0 4 -4 4 -4 8" stroke={RED} />
          <circle cx="87" cy="57" r="1.8" fill={RED} stroke="none" />
        </>
      );
    case 'love': // contact — heart eyes, soft smile
      return (
        <>
          <path d="M35 54 C40 50 47 50 51 54 M63 54 C67 50 74 50 79 54" />
          <HeartEye cx={43} cy={68} />
          <HeartEye cx={71} cy={68} />
          <path d="M46 84 C51 91 63 91 68 84" />
        </>
      );
    default:
      return (
        <>
          <g className="glide-blink"><EyeWhites /><Pupils /></g>
          <path d="M46 84 C51 90 63 90 68 84" />
        </>
      );
  }
}

/* Sketchy parcel-cube character: isometric cube body with a big front
   face, tape cross, red cheeks, little feet and arms. The waving arm
   only appears on the hero face; the accessory doodle rides top-right
   and pops when the section changes. */
function CubeCharacter({ stop }) {
  const { face, icon } = stop;
  return (
    <div className="glide-bob relative h-full w-full text-pop">
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        focusable="false"
        className="h-full w-full drop-shadow-[2px_3px_0_var(--pop-shadow-soft)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* arms (behind body) */}
        {face === 'wave' ? (
          <>
            <path d="M26 80 C16 84 12 92 14 100" />
            <g className="glide-wave">
              <path d="M88 74 C99 66 105 55 104 44" />
              <path d="M104 44 l-6 -7 M104 44 l1 -9 M104 44 l7 -6" />
            </g>
          </>
        ) : face === 'thinking' ? (
          <>
            <path d="M26 80 C16 84 12 92 14 100" />
            <path d="M88 82 C84 92 76 96 68 94" />
            <circle cx="66" cy="93" r="4.5" fill="var(--paper)" />
          </>
        ) : face === 'zen' ? (
          <path d="M26 84 C36 96 78 96 88 84" opacity=".8" />
        ) : (
          <>
            <path d="M26 80 C16 84 12 92 14 100" />
            <path d="M88 80 C98 84 102 92 100 100" />
          </>
        )}
        {/* cube: top + side faces, then the big front face */}
        <path d="M24 38 L39 20 L105 20 L90 38 Z" fill="var(--paper)" />
        <path d="M90 38 L105 20 L105 88 L90 104 Z" fill="var(--paper)" opacity=".92" />
        <path d="M57 20 L57 38 M39 20 L90 38" opacity=".45" />
        <rect x="24" y="36" width="66" height="68" rx="12" fill="var(--paper)" />
        <path d="M24 48 C44 44 70 44 90 48" opacity=".4" />
        {/* face for this section */}
        <Face face={face} />
        {/* red cheeks */}
        <g stroke={RED} strokeWidth="3.4" opacity={face === 'love' ? 1 : 0.85}>
          <path d="M30 79 l7 2 M30 84 l7 1 M84 81 l-7 0 M84 86 l-7 -1" />
        </g>
        {/* feet with red soles */}
        <path d="M42 104 v7 M72 104 v7" />
        <path d="M34 113 h14 M66 113 h14" stroke={RED} strokeWidth="4.6" />
      </svg>
      {/* transforming accessory */}
      <span key={icon} className="glide-pop absolute -top-3.5 right-2 block">
        <Doodle name={icon} className="h-6 w-6 text-pop" />
      </span>
    </div>
  );
}

export default function GlideGuide() {
  const guideRef = useRef(null);
  const trackRef = useRef(null);
  const charRef = useRef(null);
  const fillRef = useRef(null);
  const badgeRef = useRef(null);
  const ringRef = useRef(null);
  const progressRef = useRef(0);
  const bubbleTimer = useRef(0);
  const jumpTimer = useRef(0);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);
  const [active, setActive] = useState(0);
  const [dots, setDots] = useState(() => STOPS.map((_, i) => i / (STOPS.length - 1)));
  const [jumping, setJumping] = useState(false);
  const [hoverBubble, setHoverBubble] = useState(false);
  const [pinnedBubble, setPinnedBubble] = useState(false);
  const [bubblePct, setBubblePct] = useState(0);
  const [scrubbing, setScrubbing] = useState(false);

  const bubbleVisible = hoverBubble || pinnedBubble;
  const stop = STOPS[active];

  const showBubble = () => setBubblePct(Math.round(progressRef.current * 100));

  const triggerJump = () => {
    setJumping(false);
    requestAnimationFrame(() => setJumping(true));
    window.clearTimeout(jumpTimer.current);
    jumpTimer.current = window.setTimeout(() => setJumping(false), 720);
  };

  const pokeCharacter = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    triggerJump();
    showBubble();
    setPinnedBubble(true);
    window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setPinnedBubble(false), 2600);
  };

  const scrollToStop = (i) => {
    const { id } = STOPS[i];
    if (window.__lenis) {
      window.__lenis.scrollTo(id === 'top' ? 0 : `#${id}`, { offset: 0, duration: 1.2 });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  /* Drag the rail (or the character) to scrub through the page. */
  const scrubToClientY = (clientY) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const y = p * max;
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
    else window.scrollTo(0, y);
  };

  const onRailPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragRef.current = { id: e.pointerId, startY: e.clientY, moved: false, fromChar: false };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setScrubbing(true);
    scrubToClientY(e.clientY);
  };

  const onCharPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragRef.current = { id: e.pointerId, startY: e.clientY, moved: false, fromChar: true };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    if (Math.abs(e.clientY - drag.startY) > 6) {
      drag.moved = true;
      setScrubbing(true);
    }
    if (drag.moved) scrubToClientY(e.clientY);
  };

  const onPointerUp = (e) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    if (drag.moved && drag.fromChar) suppressClickRef.current = true;
    dragRef.current = null;
    setScrubbing(false);
  };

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
      progressRef.current = p;
      const track = trackRef.current;
      const char = charRef.current;
      if (track && char) {
        const travel = Math.max(0, track.offsetHeight - char.offsetHeight);
        char.style.transform = `translate3d(0, ${(p * travel).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      if (badgeRef.current) badgeRef.current.style.transform = `rotate(${rot.toFixed(2)}deg)`;
      if (ringRef.current) {
        const c = 2 * Math.PI * 26;
        ringRef.current.style.strokeDashoffset = `${(c * (1 - p)).toFixed(1)}`;
      }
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

    /* Eyes follow the cursor (desktop fine-pointer, motion allowed). */
    let eyeRaf = 0;
    const onCursor = (e) => {
      if (eyeRaf) return;
      eyeRaf = requestAnimationFrame(() => {
        eyeRaf = 0;
        const guide = guideRef.current;
        const anchor =
          charRef.current && charRef.current.offsetParent ? charRef.current : badgeRef.current;
        if (!guide || !anchor) return;
        const rect = anchor.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        const dist = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, dist / 320);
        guide.style.setProperty('--eye-x', `${((dx / dist) * 3.2 * reach).toFixed(2)}px`);
        guide.style.setProperty('--eye-y', `${((dy / dist) * 2.6 * reach).toFixed(2)}px`);
      });
    };
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (finePointer && !reduced) window.addEventListener('pointermove', onCursor, { passive: true });

    measureDots();
    const settle = setTimeout(measureDots, 600); // after preloader/fonts
    window.addEventListener('resize', measureDots);
    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(eyeRaf);
      clearTimeout(settle);
      window.removeEventListener('resize', measureDots);
      window.removeEventListener('pointermove', onCursor);
    };
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(bubbleTimer.current);
      window.clearTimeout(jumpTimer.current);
    },
    [],
  );

  const bubble = (placement) => (
    <span
      role="status"
      style={placement.includes('top-1/2') ? { transform: 'translateY(-50%)' } : undefined}
      className={`pointer-events-none absolute z-40 w-max max-w-[11rem] rounded-2xl border-2 border-pop bg-paper px-3 py-1.5 text-left shadow-[3px_3px_0_var(--pop-shadow-soft)] transition-all duration-300 ${placement} ${
        bubbleVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
      }`}
    >
      <span className="block font-mono text-[11px] font-bold tracking-widest text-pop uppercase">
        {stop.label} · {bubblePct}%
      </span>
      <span className="block text-xs font-medium text-ink">{stop.phrase}</span>
      <span className="absolute top-1/2 -left-[7px] h-3 w-3 -translate-y-1/2 rotate-45 border-b-2 border-l-2 border-pop bg-paper max-lg:top-auto max-lg:-bottom-[7px] max-lg:left-6 max-lg:translate-y-0 max-lg:border-r-2 max-lg:border-b-2 max-lg:border-l-0" />
    </span>
  );

  const characterButton = (placement) => (
    <button
      type="button"
      onClick={pokeCharacter}
      onMouseEnter={() => {
        triggerJump();
        showBubble();
        setHoverBubble(true);
      }}
      onMouseLeave={() => setHoverBubble(false)}
      onFocus={() => {
        showBubble();
        setHoverBubble(true);
      }}
      onBlur={() => setHoverBubble(false)}
      onPointerDown={placement === 'rail' ? onCharPointerDown : undefined}
      onPointerMove={placement === 'rail' ? onPointerMove : undefined}
      onPointerUp={placement === 'rail' ? onPointerUp : undefined}
      onPointerCancel={placement === 'rail' ? onPointerUp : undefined}
      aria-label={`Cube guide, current section ${stop.label}. Activate for a jump${placement === 'rail' ? ', or drag to scrub the page' : ''}`}
      className="group relative block h-full w-full cursor-pointer touch-none rounded-full outline-none select-none"
    >
      <span className={`block h-full w-full ${jumping ? 'glide-jump' : ''}`}>
        <CubeCharacter stop={stop} />
      </span>
      {bubble(
        placement === 'rail'
          ? 'top-1/2 left-[calc(100%+14px)]'
          : 'bottom-[calc(100%+14px)] left-0',
      )}
    </button>
  );

  return (
    <div ref={guideRef} className="glide-guide pointer-events-none">
      {/* Desktop rail: dashed route + progress fill + clickable section
          dots + the character. Drag anywhere on the rail to scrub. */}
      <nav
        aria-label="Section guide"
        className="group/rail fixed top-[13vh] bottom-[13vh] left-0 z-30 hidden w-[52px] lg:block"
      >
        <div
          ref={trackRef}
          onPointerDown={onRailPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className={`pointer-events-auto absolute inset-0 touch-none ${scrubbing ? 'cursor-grabbing' : 'cursor-grab'}`}
          title="Drag to scrub · click a dot to jump"
        >
          {/* dashed route */}
          <div
            className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed transition-colors ${
              scrubbing ? 'border-pop/80' : 'border-pop/35 group-hover/rail:border-pop/60'
            }`}
          />
          {/* travelled route */}
          <div
            ref={fillRef}
            className="absolute top-0 bottom-0 left-1/2 w-[3px] origin-top -translate-x-1/2 rounded bg-pop/80 shadow-[0_0_8px_var(--pop-shadow-soft)]"
            style={{ transform: 'scaleY(0)' }}
          />
        </div>

        {/* progress dots: real buttons that jump to their section */}
        {dots.map((d, i) => (
          <button
            key={STOPS[i].id}
            type="button"
            onClick={() => scrollToStop(i)}
            aria-label={`Go to ${STOPS[i].label}`}
            aria-current={i === active ? 'true' : undefined}
            className="group/dot pointer-events-auto absolute left-1/2 z-10 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full outline-none"
            style={{ top: `${(d * 100).toFixed(2)}%` }}
          >
            <span
              className={`block rounded-full border-2 transition-all duration-300 group-hover/dot:scale-150 group-focus-visible/dot:scale-150 ${
                i === active
                  ? 'h-3.5 w-3.5 border-pop bg-pop shadow-[0_0_0_4px_var(--pop-shadow-soft)]'
                  : i % 4 === 3
                    ? `h-2.5 w-2.5 border-[#ff2e2e] ${i < active ? 'bg-[#ff2e2e]/70' : 'bg-paper'}`
                    : i < active
                      ? 'h-2.5 w-2.5 border-pop bg-pop/50'
                      : 'h-2.5 w-2.5 border-pop/50 bg-paper'
              }`}
            />
            <span className="pointer-events-none absolute left-[calc(100%+6px)] w-max rounded-full border border-pop/50 bg-paper px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-pop uppercase opacity-0 shadow-[2px_2px_0_var(--pop-shadow-soft)] transition-all duration-200 group-hover/dot:opacity-100 group-focus-visible/dot:opacity-100">
              {STOPS[i].label}
            </span>
          </button>
        ))}

        {/* the gliding character (bigger, expressive, draggable) */}
        <div ref={charRef} className="absolute top-0 left-1/2 z-20 -ml-[26px] h-[52px] w-[52px] will-change-transform">
          {characterButton('rail')}
        </div>
      </nav>

      {/* Mobile / tablet: badge with progress ring, same changing faces */}
      <div className="fixed bottom-5 left-5 z-30 lg:hidden">
        <div ref={badgeRef} className="relative h-14 w-14 will-change-transform">
          <svg viewBox="0 0 60 60" aria-hidden="true" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="30" cy="30" r="26" fill="none" stroke="var(--pop)" strokeOpacity=".25" strokeWidth="3" strokeDasharray="4 5" />
            <circle
              ref={ringRef}
              cx="30"
              cy="30"
              r="26"
              fill="none"
              stroke="var(--pop)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 26}
              strokeDashoffset={2 * Math.PI * 26}
            />
          </svg>
          <div className="pointer-events-auto absolute inset-[5px] rounded-full border-2 border-pop/60 bg-paper/85 p-1 shadow-[3px_3px_0_var(--pop-shadow-soft)] backdrop-blur-sm">
            {characterButton('badge')}
          </div>
        </div>
      </div>
    </div>
  );
}
