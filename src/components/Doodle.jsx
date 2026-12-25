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
