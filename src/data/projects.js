/**
 * @typedef {Object} Project
 * @property {string} id
 * @property {string} code
 * @property {string} title
 * @property {string} category
 * @property {string} year
 * @property {string} client
 * @property {string} role
 * @property {string} illustration
 * @property {string} description
 * @property {string[]} deliverables
 * @property {string} github
 * @property {string|null} live
 */

/** @type {Project[]} */
export const projects = [
  {
    id: 'xkargo',
    banner: '/dacovo-banner.svg',
    code: "A'01",
    title: 'DACOVO',
    category: 'Parcel Tracking App / Expo React Native / FastAPI / Supabase — Every parcel, tracked.',
    year: '©2026',
    client: 'Consumer Logistics — India',
    role: 'Founder & Full-Stack Developer',
    tier: 'showcase',
    illustration: 'xkargo',
    thumbnail: '/dacovo-thumbnail.svg',
    thumbnailAlt: 'Dacovo — Every parcel tracked. Phone showing live parcel tracking, cyan cube logo and India route map.',
    description: 'Dacovo tracks every parcel in one place: Gmail auto-import asks before adding orders, a movement map follows courier scans city by city, a shipping cost estimator compares couriers, and barcode/QR scan adds a parcel in seconds. Built for iOS, Android and the web (PWA) from one codebase.',
    deliverables: [
      'Gmail Auto-Import with Review Before Adding',
      'Movement Map + Live Tracking Timeline',
      'Shipping Cost Estimator & Courier Compare',
      'Barcode / QR Scan to Add Parcels'
    ],
    github: 'https://github.com/aniruthramidi/XkargO',
    live: 'https://trackly-pwa.vercel.app',
    caseStudy: '/dacovo-case-study.pdf',
    release: 'https://github.com/aniruthramidi/XkargO/releases/tag/v1.1.0',
    downloads: [
      { label: 'Download v1.1.0', href: 'https://github.com/aniruthramidi/XkargO/releases/tag/v1.1.0', primary: true },
      { label: 'APK', href: 'https://github.com/aniruthramidi/XkargO/releases/download/v1.1.0/Xkargo.apk' },
      { label: 'IPA', href: 'https://github.com/aniruthramidi/XkargO/releases/download/v1.1.0/Xkargo.ipa' },
      { label: 'Open PWA', href: 'https://trackly-pwa.vercel.app' }
    ]
  },
  {
    id: 'retrieva',
    code: "A'06",
    title: 'RETRIEVA',
    category: 'RAG Document Search / Hybrid Retrieval / FastAPI + React TypeScript',
    year: '©2026',
    client: 'Document Intelligence — Personal Project',
    role: 'Full-Stack AI Developer',
    tier: 'showcase',
    illustration: 'retrieva',
    description: 'Retrieva answers questions over your own documents: upload txt, md, pdf or docx files and ask in plain language. Hybrid dense + sparse retrieval fused with Reciprocal Rank Fusion finds the right passages, and every answer is grounded with [Source N] citations so you can check exactly where it came from.',
    deliverables: [
      'Hybrid Dense + Sparse Retrieval with RRF Fusion',
      'Grounded Answers Cited as [Source N]',
      'FastAPI Backend + React / TypeScript Frontend',
      '118 Backend + 21 Frontend Tests Passing'
    ],
    github: 'https://github.com/aniruthramidi/Retrieva',
    live: null,
    caseStudy: '/rag-case-study.pdf'
  },
  {
    id: 'multimodal-rag',
    code: "A'07",
    title: 'MULTIMODAL RAG',
    category: 'Multimodal RAG / Text, Images & Tables in PDFs / Per-Modality FAISS',
    year: '©2026',
    client: 'Multimodal Document AI — Personal Project',
    role: 'AI Engineer',
    tier: 'showcase',
    illustration: 'multimodal',
    description: 'A multimodal RAG system that reads PDFs the way they are actually built — text, images and tables together. Each modality gets its own FAISS index, a query router sends questions to the right index, and answers cite the modality they came from, with GPT-4V for vision and an offline fallback when no API is available.',
    deliverables: [
      'Per-Modality FAISS Indexes (Text / Image / Table)',
      'Query Router Across Modalities',
      'Answers with Modality Citations',
      'GPT-4V Vision + Offline Fallback · 44 Tests'
    ],
    github: 'https://github.com/aniruthramidi/multimodal-rag',
    live: null,
    caseStudy: '/rag-case-study.pdf'
  },
  {
    id: 'decibel',
    banner: '/banners/decibel.svg',
    code: "A'05",
    title: 'DECIBEL',
    category: 'Full-Stack Streaming Platform / Web Audio API / Waveform Visualizer',
    year: '©24.26',
    client: 'Audio Technology & Streaming Labs',
    role: 'Full-Stack Engineer & Audio Architecture Lead',
    tier: 'showcase',
    illustration: 'decibel',
    description: 'A full-stack music streaming platform engineered for real-time acoustic feedback. Features an interactive Web Audio API processing graph with Gain, BiquadFilter, and AnalyserNode pipelines rendering 60 FPS live waveform frequency spectrums on HTML5 Canvas, supported by a RESTful Node.js and MongoDB backend.',
    deliverables: [
      'Real-Time Web Audio Frequency Analyser Graph',
      'HTML5 Canvas Live Waveform Visualizer (60 FPS)',
      'RESTful Express/MongoDB Backend Architecture',
      'Responsive Custom Audio Player Interface'
    ],
    github: 'https://github.com/aniruthramidi/decibel',
    live: 'https://decibel-zeta.vercel.app'
  },
  {
    id: 'trading-bot',
    banner: '/banners/trading-bot.svg',
    code: "A'02",
    title: 'TRADING BOT',
    category: 'Algorithmic Quantitative Engine / Binance Futures / Python Pipelines',
    year: '©24.26',
    client: 'Crypto Quantitative Trading & Analytics',
    role: 'Python & Algorithmic Systems Engineer',
    tier: 'mini',
    illustration: 'trading',
    description: 'High-frequency Binance Futures trading bot featuring low-latency WebSocket market streaming and automated technical indicator calculation with Pandas and NumPy (RSI, MACD, EMAs). Includes risk management routines with trailing stop-loss, take-profit triggers, and an interactive real-time CLI terminal.',
    deliverables: [
      'Binance Futures Low-Latency WebSocket Streams',
      'Vectorized Technical Indicators (RSI, MACD, EMAs)',
      'Dynamic Trailing Stop-Loss & Risk Management',
      'Interactive Real-Time Portfolio Performance CLI'
    ],
    github: 'https://github.com/aniruthramidi/trading-bot',
    live: null
  },
  {
    id: 'neon-breakout',
    banner: '/banners/neon-breakout.svg',
    code: "A'03",
    title: 'NEON BREAKOUT',
    category: 'Interactive Game Physics / HTML5 Canvas / Retro Cyber Aesthetics',
    year: '©24.26',
    client: 'Experimental Web Game Lab',
    role: 'Physics Engine & Frontend Developer',
    tier: 'mini',
    illustration: 'neon',
    description: 'A retro-cyber neon arcade breakout game engineered from scratch in vanilla JavaScript and HTML5 Canvas. Includes a custom 60 FPS collision physics engine with ball deflection math, velocity multipliers, glowing neon particle explosions, and persistent local high-score tracking.',
    deliverables: [
      'Custom 60 FPS Collision Detection & Vector Deflection',
      'Particle Explosion Engine upon Brick Destruction',
      'Dynamic Ball Velocity Scaling & Paddle Angles',
      'High-Performance HTML5 Canvas Neon Glow Shader'
    ],
    github: 'https://github.com/aniruthramidi/neon-breakout-game',
    live: 'https://neonbrakeout1.netlify.app'
  },
  {
    id: 'calculator',
    banner: '/banners/calculator.svg',
    code: "A'04",
    title: 'CALCULATOR STUDIO',
    category: 'Expression Parser / CSS Grid Mastery / Keyboard Input Architecture',
    year: '©24.26',
    client: 'Precision Tools & UI Lab',
    role: 'Frontend & State Architecture Developer',
    tier: 'mini',
    illustration: 'calculator',
    description: 'A responsive scientific calculator application built to demonstrate CSS Grid structural resilience, state management without external bloat, and a robust mathematical expression parser with parentheses tokenization and syntax validation.',
    deliverables: [
      'Mathematical Expression Tokenizer & Evaluator',
      'Full Keyboard Event Shortcut Listener Architecture',
      'Fluid CSS Grid Layout with Glassmorphic Elements',
      'Real-Time Calculation History & Memory Registers'
    ],
    github: 'https://github.com/aniruthramidi/calculator',
    live: null
  }
];

export default projects;
