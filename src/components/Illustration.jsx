import React from 'react';

/* Clean hand-drawn-style SVG illustrations — no AI pictures, no watermark. */
const scenes = {
  xkargo: (
    <>
      <rect width="800" height="520" fill="#050505" />
      <path d="M70 420 C220 300 300 380 430 250 S640 130 730 90" fill="none" stroke="#22d3ee" strokeWidth="5" strokeDasharray="12 14" strokeLinecap="round" />
      <circle cx="70" cy="420" r="14" fill="#22d3ee" /><circle cx="430" cy="250" r="14" fill="#fff" />
      <path d="M730 60v70M700 90h60" stroke="#22d3ee" strokeWidth="8" strokeLinecap="round" />
      <g transform="translate(300 120)">
        <path d="M100 0 200 55v110L100 220 0 165V55Z" fill="#0e7490" />
        <path d="M100 0 200 55 100 110 0 55Z" fill="#22d3ee" />
        <path d="M100 110v110L0 165V55Z" fill="#155e75" />
        <path d="M100 110v110l100-55V55Z" fill="#0891b2" />
        <path d="M50 28l100 55M150 28L50 83" stroke="#ecfeff" strokeWidth="7" opacity=".65" />
      </g>
      <rect x="70" y="70" width="210" height="58" rx="29" fill="#111" stroke="#164e63" />
      <text x="98" y="107" fill="#a5f3fc" fontFamily="monospace" fontSize="24">OUT FOR DELIVERY</text>
    </>
  ),
  decibel: (
    <>
      <rect width="800" height="520" fill="#101418" />
      {Array.from({ length: 28 }, (_, i) => {
        const h = 60 + Math.abs(Math.sin(i * 1.7)) * 260;
        return <rect key={i} x={55 + i * 25} y={260 - h / 2} width="13" height={h} rx="7" fill={i % 4 ? '#34d399' : '#a7f3d0'} />;
      })}
      <circle cx="400" cy="260" r="58" fill="#ecfdf5" /><path d="M385 228l52 32-52 32Z" fill="#065f46" />
    </>
  ),
  trading: (
    <>
      <rect width="800" height="520" fill="#0b1220" />
      {[120, 210, 300, 390].map((y) => <line key={y} x1="60" x2="740" y1={y} y2={y} stroke="#1e3a5f" strokeWidth="2" />)}
      <path d="M70 400 190 330 290 360 420 220 540 260 720 110" fill="none" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
      {[[190,330],[420,220],[720,110]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="13" fill="#e0f2fe" />)}
      {[[130,300,80],[250,270,110],[380,300,70],[510,190,100],[640,150,80]].map(([x,y,h]) => <g key={x}><line x1={x} x2={x} y1={y-35} y2={y+h+35} stroke="#f59e0b" strokeWidth="5"/><rect x={x-18} y={y} width="36" height={h} rx="5" fill="#f59e0b" opacity=".8"/></g>)}
    </>
  ),
  neon: (
    <>
      <rect width="800" height="520" fill="#12071f" />
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 9 }, (_, c) => (
        <rect key={`${r}-${c}`} x={70 + c * 74} y={60 + r * 42} width="62" height="30" rx="7" fill={['#f472b6','#a78bfa','#22d3ee','#facc15','#34d399','#fb7185'][r]} opacity={r === 2 && c > 5 ? .18 : .92} />
      )))}
      <circle cx="470" cy="390" r="17" fill="#fff" />
      <rect x="330" y="445" width="190" height="20" rx="10" fill="#22d3ee" />
    </>
  ),
  calculator: (
    <>
      <rect width="800" height="520" fill="#f3ead8" />
      <rect x="255" y="45" width="290" height="430" rx="30" fill="#171717" />
      <rect x="285" y="78" width="230" height="82" rx="14" fill="#d9f99d" />
      <text x="480" y="135" textAnchor="end" fontFamily="monospace" fontSize="42" fill="#1a2e05">1,248</text>
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={285 + (i % 3) * 80} y={185 + Math.floor(i / 3) * 68} width="66" height="52" rx="13" fill={i === 11 ? '#f97316' : '#333'} />
      ))}
    </>
  ),
  retrieva: (
    <>
      <rect width="800" height="520" fill="#07131c" />
      <rect x="120" y="70" width="300" height="380" rx="18" fill="#0f2436" stroke="#164e63" strokeWidth="3" />
      {[130, 180, 230, 280].map((y) => <rect key={y} x="160" y={y} width="220" height="16" rx="8" fill="#155e75" />)}
      <rect x="160" y="330" width="220" height="44" rx="10" fill="#083344" stroke="#22d3ee" strokeWidth="3" />
      <text x="182" y="360" fill="#a5f3fc" fontFamily="monospace" fontSize="24">[Source 1]</text>
      <circle cx="540" cy="240" r="105" fill="none" stroke="#22d3ee" strokeWidth="14" />
      <line x1="620" y1="325" x2="710" y2="425" stroke="#22d3ee" strokeWidth="26" strokeLinecap="round" />
      <text x="470" y="255" fill="#ecfeff" fontFamily="monospace" fontSize="34">RRF</text>
    </>
  ),
  multimodal: (
    <>
      <rect width="800" height="520" fill="#140b24" />
      <rect x="80" y="80" width="290" height="170" rx="16" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="3" />
      {[120, 160, 200].map((y) => <rect key={y} x="115" y={y} width="220" height="15" rx="7" fill="#7c3aed" />)}
      <rect x="430" y="80" width="290" height="170" rx="16" fill="#082f2e" stroke="#34d399" strokeWidth="3" />
      <circle cx="515" cy="145" r="30" fill="#facc15" />
      <path d="M455 235 555 150 625 215 665 180 700 235Z" fill="#059669" />
      <rect x="255" y="300" width="290" height="150" rx="16" fill="#2a1207" stroke="#f59e0b" strokeWidth="3" />
      {[350, 400].map((y) => <line key={y} x1="255" x2="545" y1={y} y2={y} stroke="#f59e0b" strokeWidth="3" />)}
      {[352, 448].map((x) => <line key={x} x1={x} x2={x} y1="300" y2="450" stroke="#f59e0b" strokeWidth="3" />)}
      <circle cx="400" cy="275" r="17" fill="#fff" />
    </>
  ),
  philosophy: (
    <>
      <defs><linearGradient id="ph" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#164e63"/><stop offset=".55" stopColor="#0f766e"/><stop offset="1" stopColor="#365314"/></linearGradient></defs>
      <rect width="800" height="520" fill="url(#ph)" />
      <circle cx="620" cy="110" r="150" fill="#a5f3fc" opacity=".22" /><circle cx="150" cy="430" r="190" fill="#fef08a" opacity=".18" />
      <path d="M0 390 C180 300 280 450 460 340 S680 220 800 280" fill="none" stroke="#ecfeff" strokeWidth="4" opacity=".65" />
      <path d="M0 440 C200 350 330 490 520 380 S700 290 800 340" fill="none" stroke="#ecfeff" strokeWidth="3" opacity=".4" />
      <g fill="none" stroke="#fef9c3" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="688" cy="96" r="34" /><circle cx="688" cy="96" r="41" opacity=".4" />
        <path d="M688 30v-16M688 162v16M622 96h-16M754 96h16M642 50l-12-12M734 142l12 12M734 50l12-12M642 142l-12 12" />
      </g>
      <g fill="none" stroke="#ecfeff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".85">
        <path d="M96 84 l7 20 21 1 -17 13 6 21 -17-12 -17 12 6-21 -17-13 21-1 Z" />
        <path d="M210 150 l5 14 15 1 -12 9 4 15 -12-9 -12 9 4-15 -12-9 15-1 Z" opacity=".7" />
        <path d="M520 70 c14-10 26 4 40-4 c12-7 22 2 34-3" opacity=".7" />
        <path d="M60 470 C180 410 300 480 430 420 S640 330 750 360" strokeDasharray="3 16" strokeWidth="6" opacity=".8" />
      </g>
      <g transform="translate(596 300)" fill="none" stroke="#a5f3fc" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 4 L116 34 L113 96 L60 126 L8 94 L10 32 Z" />
        <path d="M10 32 L60 60 L116 34 M60 60 L60 126" />
        <path d="M34 18 L88 46 M34 46 L88 18" opacity=".55" />
      </g>
    </>
  ),
};

scenes.fullstack = scenes.xkargo;
scenes.ui = scenes.neon;
scenes.audio = scenes.decibel;
scenes.data = scenes.trading;
scenes.gradient = scenes.philosophy;

export default function Illustration({ name = 'philosophy', title = 'Illustration', className = '' }) {
  return (
    <svg viewBox="0 0 800 520" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice" className={className}>
      <title>{title}</title>
      {scenes[name] || scenes.philosophy}
    </svg>
  );
}
