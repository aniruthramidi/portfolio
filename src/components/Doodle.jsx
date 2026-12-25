import React from 'react';

/* Hand-drawn doodles — sketchy double strokes, wobbly paths, round caps.
   Decorative only (aria-hidden), colour comes from currentColor. */
const paths = {
  star: (
    <>
      <path d="M50 6 L60 38 L94 36 L67 57 L76 90 L50 70 L24 91 L33 57 L6 37 L40 38 Z" />
      <path d="M50 14 L57 39 L84 38 L62 55 L69 81 L50 66 L31 82 L38 55 L16 39 L43 40 Z" opacity=".45" />
    </>
  ),
  arrow: (
    <>
      <path d="M8 82 C30 40 58 24 88 20" />
      <path d="M66 8 L90 19 L76 42" />
      <path d="M12 88 C34 48 60 30 86 26" opacity=".4" />
    </>
  ),
  squiggle: (
    <>
      <path d="M4 52 C18 30 30 74 44 52 C58 30 70 74 84 52 C90 42 94 46 97 52" />
      <path d="M4 62 C18 42 30 82 44 62 C58 42 70 82 84 62" opacity=".4" />
    </>
  ),
  cube: (
    <>
      <path d="M50 8 L88 28 L86 72 L50 93 L13 71 L14 27 Z" />
      <path d="M14 27 L50 47 L88 28 M50 47 L50 93" />
      <path d="M32 17 L68 36 M32 36 L68 17" opacity=".55" />
    </>
  ),
  pencil: (
    <>
      <path d="M18 82 L26 58 L70 14 L86 30 L42 74 Z" />
      <path d="M62 22 L78 38 M26 58 L42 74" opacity=".6" />
      <path d="M10 92 C30 88 52 90 76 86" opacity=".5" />
    </>
  ),
  spiral: (
    <>
      <path d="M50 50 m-6 0 a6 6 0 1 1 12 0 a13 13 0 1 1 -26 0 a21 21 0 1 1 42 0 a30 30 0 1 1 -60 0 a39 39 0 1 1 78 0" />
    </>
  ),
  sun: (
    <>
      <circle cx="50" cy="50" r="20" />
      <circle cx="50" cy="50" r="24" opacity=".4" />
      <path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l8 8M72 72l8 8M80 20l-8 8M28 72l-8 8" />
    </>
  ),
  check: (
    <>
      <path d="M12 54 L40 80 L88 20" />
      <path d="M16 62 L40 86 L84 30" opacity=".4" />
    </>
  ),
  code: (
    <>
      <path d="M36 24 L14 50 L37 77" />
      <path d="M64 23 L87 50 L63 76" />
      <path d="M56 16 L44 84" opacity=".6" />
    </>
  ),
  plane: (
    <>
      <path d="M8 52 L92 14 L62 88 L46 62 Z" />
      <path d="M46 62 L92 14" opacity=".6" />
      <path d="M14 78 C26 84 34 82 42 76" opacity=".5" strokeDasharray="4 7" />
    </>
  ),
  heart: (
    <>
      <path d="M50 86 C20 62 12 44 20 30 C27 18 44 20 50 34 C56 20 73 17 80 29 C88 44 79 63 50 86 Z" />
      <path d="M50 76 C28 58 22 45 27 35" opacity=".45" />
    </>
  ),
  bulb: (
    <>
      <path d="M50 10 a26 26 0 1 1 -14 47 c3 2 4 5 4 9 h20 c0-4 1-7 4-9 a26 26 0 0 0 -14-47 Z" />
      <path d="M41 76h18M44 86h12" />
      <path d="M42 44 l8-12 8 12" opacity=".6" />
    </>
  ),
  sparkles: (
    <>
      <path d="M42 8 L48 34 L74 40 L48 47 L42 74 L35 47 L9 40 L35 34 Z" />
      <path d="M76 58 L80 72 L94 76 L80 81 L76 95 L71 81 L57 76 L71 72 Z" opacity=".65" />
      <path d="M78 10 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 Z" opacity=".5" />
    </>
  ),
  crown: (
    <>
      <path d="M14 78 L10 34 L36 54 L50 22 L65 54 L90 32 L86 78 Z" />
      <path d="M16 88 C38 84 62 90 84 86" opacity=".55" />
      <circle cx="50" cy="66" r="4" opacity=".7" />
    </>
  ),
  rocket: (
    <>
      <path d="M50 6 C66 20 72 42 68 64 L32 64 C28 42 34 20 50 6 Z" />
      <circle cx="50" cy="38" r="10" />
      <path d="M32 56 L16 78 L34 74 M68 56 L84 78 L66 74" />
      <path d="M42 74 C44 84 48 90 50 96 C53 89 57 83 58 74" opacity=".6" />
    </>
  ),
  music: (
    <>
      <path d="M38 78 V26 L76 16 V64" />
      <path d="M38 38 L76 28" opacity=".55" />
      <circle cx="29" cy="79" r="10" />
      <circle cx="67" cy="65" r="10" />
    </>
  ),
  coffee: (
    <>
      <path d="M18 38 h54 l-5 44 a8 8 0 0 1 -8 7 H31 a8 8 0 0 1 -8 -7 Z" />
      <path d="M72 46 c12 -2 18 6 15 14 c-3 9 -12 12 -20 10" />
      <path d="M34 26 c-4 -6 4 -8 0 -15 M52 26 c-4 -6 4 -8 0 -15" opacity=".6" />
    </>
  ),
  bolt: (
    <>
      <path d="M56 5 L22 56 L44 56 L36 95 L78 40 L54 40 Z" />
      <path d="M56 16 L34 49 L49 49" opacity=".45" />
    </>
  ),
  smiley: (
    <>
      <circle cx="50" cy="50" r="40" />
      <circle cx="50" cy="50" r="44" opacity=".35" />
      <path d="M34 42 h.1 M66 42 h.1" strokeWidth="7" />
      <path d="M32 62 C42 74 60 74 69 60" />
    </>
  ),
  flower: (
    <>
      <circle cx="50" cy="50" r="9" />
      <path d="M50 12 c8 10 8 20 0 29 c-8 -9 -8 -19 0 -29 Z M86 36 c-12 3 -20 0 -27 7 c9 7 18 5 27 -7 Z M78 78 c-12 -4 -19 -11 -24 -20 c11 -2 19 5 24 20 Z M24 80 c4 -12 11 -19 20 -23 c2 11 -6 19 -20 23 Z M14 36 c12 2 19 7 25 14 c-10 5 -19 0 -25 -14 Z" />
      <path d="M50 62 C49 76 52 86 47 96" opacity=".55" />
    </>
  ),
  cloud: (
    <>
      <path d="M28 76 a16 16 0 0 1 -2 -32 a24 24 0 0 1 45 -6 a18 18 0 0 1 8 38 Z" />
      <path d="M36 88 l-3 7 M54 88 l-3 7 M72 88 l-3 7" opacity=".55" />
    </>
  ),
  moon: (
    <>
      <path d="M72 12 a40 40 0 1 0 18 62 a32 32 0 0 1 -18 -62 Z" />
      <path d="M78 22 l2 7 7 2 -7 2 -2 7 -2 -7 -7 -2 7 -2 Z" opacity=".65" />
    </>
  ),
  pin: (
    <>
      <path d="M50 94 C50 94 18 62 18 40 a32 32 0 0 1 64 0 C82 62 50 94 50 94 Z" />
      <circle cx="50" cy="40" r="13" />
      <path d="M28 92 C42 87 60 92 74 88" opacity=".45" strokeDasharray="4 7" />
    </>
  ),
  phone: (
    <>
      <path d="M34 8 h34 a6 6 0 0 1 6 6 v72 a6 6 0 0 1 -6 6 H34 a6 6 0 0 1 -6 -6 V14 a6 6 0 0 1 6 -6 Z" />
      <path d="M42 82 h18" opacity=".6" />
      <path d="M40 30 l7 7 13 -15" opacity=".7" />
    </>
  ),
  ring: (
    <>
      <path d="M50 10 a40 38 0 1 1 -28 66 a42 40 0 1 1 56 -52 a38 36 0 1 0 -34 46" />
    </>
  ),
  wave: (
    <>
      <path d="M4 38 C18 20 32 56 46 38 C60 20 74 56 88 38 C93 31 96 33 98 38" />
      <path d="M4 62 C18 44 32 80 46 62 C60 44 74 80 88 62" opacity=".5" />
    </>
  ),
  dots: (
    <>
      <path d="M18 26 h.1 M50 20 h.1 M82 28 h.1 M32 54 h.1 M66 52 h.1 M20 82 h.1 M54 84 h.1 M84 78 h.1" strokeWidth="8" />
    </>
  ),
  target: (
    <>
      <circle cx="48" cy="52" r="38" />
      <circle cx="48" cy="52" r="24" opacity=".6" />
      <circle cx="48" cy="52" r="9" />
      <path d="M48 52 L86 14 M72 12 h16 v16" />
    </>
  ),
  chat: (
    <>
      <path d="M14 20 h72 a6 6 0 0 1 6 6 v38 a6 6 0 0 1 -6 6 H42 L24 88 V70 H14 a6 6 0 0 1 -6 -6 V26 a6 6 0 0 1 6 -6 Z" />
      <path d="M28 42 h44 M28 56 h28" opacity=".6" />
    </>
  ),
  eye: (
    <>
      <path d="M6 50 C24 24 40 16 50 16 C62 16 78 26 94 50 C78 76 62 84 50 84 C38 84 22 74 6 50 Z" />
      <circle cx="50" cy="50" r="15" />
      <path d="M50 24 V12 M24 32 L16 22 M76 32 l8 -10" opacity=".55" />
    </>
  ),
  package: (
    <>
      <path d="M16 34 L50 18 L84 34 V72 L50 88 L16 72 Z" />
      <path d="M16 34 L50 50 L84 34 M50 50 V88" />
      <path d="M34 26 L66 42" opacity=".6" />
    </>
  ),
};

export default function Doodle({ name = 'star', className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] || paths.star}
    </svg>
  );
}

/* Scatter a whole field of doodles over a section. Items are
   [name, className] with absolute positioning in the className.
   Decorative only: pointer-events-none, aria-hidden, clipped to the
   section, and most are hidden on mobile via their own classes. */
export function DoodleScatter({ items = [] }) {
  return (
    <div aria-hidden="true" className="doodle-scatter pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {items.map(([name, className], i) => (
        <Doodle
          key={`${name}-${i}`}
          name={name}
          className={`absolute ${i % 3 === 0 ? 'doodle-wiggle' : ''} ${
            // ~1 in 4 doodles gets a solid red accent; cobalt/cyan stays main
            i % 4 === 3 ? className.replace(/text-pop\S*/g, 'text-[#ff2e2e]') : className
          }`}
        />
      ))}
    </div>
  );
}

/* Hand-drawn divider row for section bottoms / between blocks. */
export function DoodleDivider({ className = '', dark = false }) {
  const base = dark ? 'text-popcyan-light' : 'text-popcyan';
  return (
    <div aria-hidden="true" className={`pointer-events-none flex items-center justify-center gap-3 sm:gap-5 ${className}`}>
      <Doodle name="squiggle" className={`w-20 sm:w-32 h-6 ${base} opacity-70`} />
      <Doodle name="star" className="w-6 h-6 text-pop -rotate-12" />
      <Doodle name="heart" className="w-6 h-6 text-[#ff2e2e] rotate-6" />
      <Doodle name="sparkles" className="hidden sm:block w-7 h-7 text-pop" />
      <Doodle name="squiggle" className={`w-20 sm:w-32 h-6 ${base} opacity-70 -scale-x-100`} />
    </div>
  );
}
