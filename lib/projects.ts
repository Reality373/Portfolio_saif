import { ProjectData } from '@/types';

export const projects: ProjectData[] = [
  {
    id: 'can-firewall',
    title: 'CAN Firewall',
    tagline: 'Inline intrusion-prevention system for automotive CAN buses · accepted at IEEE ICTBIG 2026',
    period: 'Aug – Nov 2026',
    role: 'Lead developer · paper co-author',
    description: `An inline, hardware-isolated Intrusion Prevention System for automotive CAN buses on an STM32F446RE. It sits between an untrusted segment and a protected one (engine, brakes, steering) and decides frame by frame what is allowed to cross, because classical CAN has no source authentication or replay protection.

Gate 1 is a deterministic policy engine: ID allowlist, direction, DLC, a per-ID bit-invariant payload mask, GCRA rate conformance and a flood-tier repeated-payload check. Gate 2 is an on-device Mahalanobis-distance anomaly detector over payload change and burst density, chosen after an Isolation Forest and two of four features were measured out.

Hardware replays of the processed HCRL captures showed that Gate 2 added little blocking and cost legitimate delivery, so Gate 1 is now the default and Gate 2 is opt-in. The work includes a Python/Kvaser measurement bench, a Flask + SocketIO attack-simulation dashboard, a native C++ benchmarking engine and a custom CAN carrier board. The paper was accepted for presentation at IEEE ICTBIG 2026.`,
    technologies: [
      'C/C++',
      'STM32 HAL',
      'bxCAN',
      'CMSIS',
      'Python',
      'SocketCAN',
      'Flask',
      'LaTeX',
    ],
    achievements: [
      'Gate 1 blocked all 654,896 RPM-spoof, 97.57% of gear-spoof and 6,679 of 6,681 fuzzing injections on complete processed replays',
      '99.95% or more of legitimate frames delivered by Gate 1 across the benign and attack replays',
      'Largest observed two-gate cost: 2,557 cycles (14.2 µs), 7.1% of the 200 µs design budget',
      'Reported the limit openly: these gates cannot reliably stop a spoofer that matches a legitimate ID and cadence',
      'Paper accepted at IEEE ICTBIG 2026 (Indore, December 2026)',
    ],
    metrics: [
      { label: 'Attack block (Gate 1)', value: '97.6–100%' },
      { label: 'Legit delivered', value: '99.95%+' },
      { label: 'Worst gate cost', value: '14.2µs' },
    ],
    links: { github: 'https://github.com/Reality373/CAN_Firewall' },
    tier: 'flagship',
  },
  {
    id: 'fiberopticcalc',
    title: 'FiberOpticCalc',
    tagline: 'Professional PON network design app — on Google Play, with a Pro web portal',
    period: 'Dec 2025 – present',
    role: 'Founder & sole developer, AuraByte Studios · 730+ commits',
    description: `A native Android application for telecom engineers and field technicians to design and calculate optical power budgets for Passive Optical Networks, combining optical-loss math with live geospatial network mapping. On Google Play with 6.29K installs, 2.29K active devices and a 4.6★ rating (Play Console, September 2026).

Core tools include a recursive power-budget calculator over a full PON component library (OLTs, splitters, couplers, ODFs, splices, ONTs), a map-based network designer (OSM and Google Maps) with route bending and Haversine distances, an OTDR fault locator with cycle detection, field photos, PDF/CSV reports and seven app languages. The optical engine lives in a pure Kotlin Multiplatform module that the web portal reuses.

Version 2.4, tagged in November 2026, adds a Pro tier through Play Billing, server-authoritative export credits in Cloud Functions with AdMob server-side verification, licensed Esri report maps with an OpenStreetMap fallback, a Pro-gated web portal at fiber.aurabyte.pro, and several rounds of security, privacy and Android-quality audits. A Material 3 redesign and a plant-level cable view are in development.`,
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Kotlin Multiplatform',
      'Firebase',
      'Cloud Functions',
      'Google Play Billing',
      'TypeScript (web portal)',
      'OSMDroid / Google Maps',
    ],
    achievements: [
      '6.29K installs, 2.29K active devices and 1.62K monthly active users (September 2026)',
      '4.6★ Google Play rating and 43.5% store-listing conversion (28-day average)',
      'Server-authoritative credit ledger (reserve / commit / release) shared by Android and web exports',
      'Pro-gated web portal live on Firebase Hosting, reusing the Kotlin Multiplatform engine',
      'Audit-driven hardening with automated tests across the core, app, Cloud Functions and Firestore rules',
    ],
    metrics: [
      { label: 'Total Installs', value: '6.29K' },
      { label: 'Active Devices', value: '2.29K' },
      { label: 'Play Rating', value: '4.6★' },
      { label: 'Monthly Active', value: '1.62K' },
    ],
    gallery: [
      { label: 'Power Budget Calculator', variant: 'calc-screen' },
      { label: 'System Architecture', variant: 'architecture' },
      { label: 'Network Designer', variant: 'map-screen' },
    ],
    links: {
      github: 'https://github.com/Reality373/FiberOpticCalc',
      playStore:
        'https://play.google.com/store/apps/details?id=com.reality.fiberopticcalc&hl=en_IN',
      live: 'https://fiber.aurabyte.pro',
    },
    tier: 'flagship',
  },
  {
    id: 'abhyuday-dbw',
    title: 'Abhyuday Racing — Drive-by-Wire (aBAJA)',
    tagline: 'Drive-by-wire & onboard compute stack for the autonomous BAJA (aBAJA) competition',
    period: 'Jan 2025 – present · two seasons',
    role: 'Technical Lead & Department Head, Team Abhyuday Racing',
    description: `Led interdisciplinary R&D teams in an Agile environment to design a distributed, fault-tolerant 3-ECU drive-by-wire system (throttle, brake, steer-by-wire) for Team Abhyuday's vehicle in the aBAJA (autonomous BAJA) competition category, built across two seasons.

Worked across a wide range of microcontrollers and toolchains to get there — Arduino and STM32 Nucleo (G071RB, F446RE) boards via STM32 HAL, Arduino framework, and Makefile-based flashing, plus ESP32-WROOM for the core DBW nodes and ESP32-S3/C3 variants elsewhere in the system — wiring up FreeRTOS-based steer/throttle-by-wire logic over CAN and a wide variety of sensors: Hall-effect wheel speed, AS5600 magnetic encoders, BNO08x/MPU6886 IMUs via direct I2C register access, and a FlySky IBUS-to-CAN bridge with failsafe scaling.

Assembled and set up the vehicle's NVIDIA Jetson Orin NX compute node, and — drawing on a strong Linux background — configured its CAN communication interface, autostart scripts, and systemd services (SVC) so the DBW system starts communicating automatically on boot; wrote the control software on both the receiving (Jetson) and controlling ends. Also built a real-time IMU/telemetry web dashboard over WebSockets, integrated BLE-based BMS telemetry after reverse-engineering a JBD/Xiaoxiang BMS serial protocol, and authored a standalone engineering journal documenting hardware bring-up and root-cause debugging.`,
    technologies: [
      'C/C++ (Arduino/STM32 HAL)',
      'STM32 Nucleo (G071RB/F446RE)',
      'ESP32 (WROOM/S3/C3)',
      'NVIDIA Jetson Orin NX',
      'Linux (systemd)',
      'FreeRTOS',
      'TWAI/CAN',
      'BLE',
    ],
    achievements: [
      '1st Place, Autonomous Emergency Braking — National aBAJA 2026, scored 100/100 (6.2m halt on a 6.0m target)',
      'Overall Top 5 — aBAJA SAEINDIA 2026',
      '1st Place, Manufacturing Excellence Award — National aBAJA 2026, for the DBW system design',
      '1st Runner-Up, MATLAB Advanced Simulation — National aBAJA 2026, GPS point-to-point autonomous traversal',
      '1st Place, Adaptive Cruise Control — aBAJA 2025 (Phase 3), after an emergency 8-hour STM32→ESP32 circuit rebuild 1 week before Phase 2 evaluation',
      'Contributed to an overall ~50% hardware cost reduction across the DBW system',
      'Set up CAN interface autostart + systemd services on the Jetson Orin NX for boot-time DBW comms',
    ],
    metrics: [
      { label: 'National awards', value: '4' },
      { label: 'DBW cost cut', value: '~50%' },
      { label: 'Seasons', value: '2' },
    ],
    links: { github: 'https://github.com/Reality373/Abhyuday_DBW_2026' },
    tier: 'flagship',
  },
  {
    id: 'cyo-image-search',
    title: 'CYO Image Search',
    tagline: 'Local-first semantic image search engine',
    period: 'Jan – Sep 2026',
    role: 'Sole developer · 56 commits',
    description: `A privacy-first, fully local semantic image search engine — "Cognitive Yield Orchestrator" — letting users search their personal photo library with natural-language queries, without any cloud upload.

A FastAPI backend with a SQLAlchemy indexing database and a React + Vite + Tailwind gallery UI. The vision pipeline combines OpenAI CLIP for zero-shot tagging, YOLOv8/RT-DETR for object detection and EasyOCR for text extraction, unified into FAISS vector search with tag-contradiction resolution. Docker Compose includes a GPU-aware CUDA setup.

The September 2026 work started with a repeatable benchmark and then fixed what it exposed: EXIF-correct shared image loading, a document mode that no longer wipes scene tags, prompt-ensembled label embeddings cached once instead of re-encoded per image, and pause/resume indexing with persisted jobs and GPU release.`,
    technologies: [
      'Python',
      'FastAPI',
      'PyTorch',
      'CLIP',
      'YOLOv8',
      'FAISS',
      'React',
      'Docker',
    ],
    achievements: [
      'Tag recall 0.603 → 0.718 and F1 0.459 → 0.503 on a 13-image benchmark',
      'Peak GPU memory 1,956 → 1,121 MB by caching 493 label embeddings, with identical tag results',
      'Pause/resume indexing with persisted jobs, checked by a 17-point script',
      'Zero cloud dependency — fully local inference and storage',
    ],
    metrics: [
      { label: 'Tag recall', value: '0.718' },
      { label: 'Peak VRAM', value: '1.1GB' },
      { label: 'Cloud calls', value: 'Zero' },
    ],
    links: { github: 'https://github.com/Reality373/Cyo_Image_Search' },
    tier: 'flagship',
  },
  {
    id: 'speed-demon',
    title: 'Speed Demon 2026 (Rust)',
    tagline: 'Four dependency-free Rust solvers for a performance competition',
    period: 'Oct – Nov 2026',
    role: 'Solo developer, team Roschefein',
    description: `Four standalone Rust submissions for Speed Demon 2026, scored on runtime, peak memory, source size and dependency count with byte-exact output: log ingestion, text indexing, CSV joins and shortest paths. Each solver uses the standard library only.

The work leaned on memory-mapped input, work stealing, AVX2 scanning, hand-rolled hash tables and memory-layout tuning, with experiments logged, including the ones that were rejected.`,
    technologies: ['Rust', 'AVX2 / SIMD', 'mmap', 'Linux', 'Docker', 'Python (differential tests)'],
    achievements: [
      'Ingestion track: 32.0 s Python reference → 24 ms on the official scoring box',
      'Board at code freeze: 30th/134 (ingest), 31st/111 (CSV join), 40th/104 (index), 43rd/113 (paths)',
      '975,192 differential query-row comparisons during the indexing architecture round',
    ],
    metrics: [
      { label: 'Ingest runtime', value: '24ms' },
      { label: 'Dependencies', value: 'std only' },
      { label: 'Ingest rank', value: '30/134' },
    ],
    links: {},
    tier: 'secondary',
  },
  {
    id: 'lockedin',
    title: 'LockedIN',
    tagline: 'Android app that turns your wallpaper into a countdown to your goals',
    period: 'Sep – Oct 2026 · in development',
    role: 'Sole developer · 90+ commits',
    description: `A Kotlin Android app that renders a daily-changing lock and home screen wallpaper counting down to a deadline, with routines, streaks, stats and home-screen widgets. Wallpapers are static renders on a schedule, so no live-wallpaper service keeps running.

A Kotlin Multiplatform core (models, domain rules, text encoders, theme palettes) sits under a Jetpack Compose app with 30 procedural themes drawn on Android Canvas, plus backup, restore and recovery flows. An October efficiency and stability audit now drives the backlog.`,
    technologies: ['Kotlin', 'Jetpack Compose', 'Kotlin Multiplatform', 'Android Canvas', 'WorkManager', 'DataStore'],
    achievements: [
      '30 procedural wallpaper themes with a swipeable picker that previews your own goal',
      'Backup safety fix: a daily copy is now skipped when corruption is found, so good copies survive',
      '211 passing tests at the October audit, followed by 16 new backup regression tests',
    ],
    links: {},
    tier: 'secondary',
  },
  {
    id: 'billstudio',
    title: 'BillStudio',
    tagline: 'Offline-first GST billing app for small businesses (Android + web)',
    period: 'Nov 2026 · in development',
    role: 'Product owner & developer',
    description: `A Flutter billing app that works without a network: GST invoices, quotations, credit notes, purchases and stock, expenses, cash and bank books, reports, PDF bill styles and Bluetooth thermal receipt printing.

Money is stored as integer paise and tax maths runs in a pure Dart domain layer with golden test cases. The Supabase backend adds row-level security, private storage and edge functions for subscriptions and shareable quote links.`,
    technologies: ['Flutter', 'Dart', 'SQLite / PowerSync', 'Supabase', 'Postgres RLS', 'RevenueCat'],
    achievements: [
      '131 host tests passing, with release APK, app bundle and web builds',
      'Tenant isolation checked against the live project with a 9-check row-level-security script',
      'Quote links that customers can accept or decline in the browser',
    ],
    links: {},
    tier: 'secondary',
  },
  {
    id: 'dum-biryani',
    title: 'Dum',
    tagline: 'Interactive cooking story: make Hyderabadi dum biryani step by step',
    period: 'Nov 2026',
    role: 'Creator · 100+ commits',
    description: `A browser piece in which you measure, slice, stir, layer, seal and serve a Hyderabadi chicken dum biryani across twelve chapters, with narration, subtitles and a printable recipe at the end. Built for the "Thankful for This Food" challenge.

Zero build and no runtime dependencies: plain ES modules, code-drawn SVG, CSS and synthesised Web Audio. Every drag also works as a tap or keyboard action, and there is a calm mode.`,
    technologies: ['JavaScript (ES modules)', 'SVG', 'CSS', 'Web Audio', 'Node test runner'],
    achievements: [
      'Heavy-scene frame cost cut from 108 ms to 16.6 ms after profiling style recalculation and layers',
      'Keyboard and tap alternatives for every drag gesture, plus subtitles and calm mode',
      'Live on Vercel with no framework or bundler',
    ],
    links: {
      github: 'https://github.com/Reality373/TheBiryani',
      live: 'https://hyderabadi-biryani.vercel.app',
    },
    tier: 'secondary',
  },
  {
    id: 'pact',
    title: 'PACT',
    tagline: 'Turn saved reels into things you actually do',
    period: 'Sep – Nov 2026 · early build',
    role: 'Sole developer',
    description: `An Android app where sharing a short video captures it as something to act on: a tool to install, a resource, a deadline or a tip.

The first two milestones (foundations and share-sheet capture) are built in Kotlin and Jetpack Compose against a simulated processing layer. The extraction backend is designed but not yet built.`,
    technologies: ['Kotlin', 'Jetpack Compose', 'Material 3'],
    achievements: [
      'Share-target capture flow with in-app add and a ready notification',
      '128 unit tests and 13 instrumented tests at the capture milestone',
    ],
    links: {},
    tier: 'secondary',
  },
  {
    id: 'suraksha360',
    title: 'Suraksha360',
    tagline: 'Cybersecurity monitoring dashboard + mobile companion app',
    period: 'Feb – Aug 2026',
    role: 'Core contributor · 20/38 commits',
    description: `A cybersecurity dashboard platform for SMBs providing device monitoring, threat detection, vulnerability tracking, and incident response, paired with a React Native companion app.

Built the mobile companion app including an Expo SDK 54 upgrade and dynamic map-circle scaling for device geolocation views, implemented live device geolocation end-to-end, and wrote a PowerShell "Advanced Security Auditor" payload script performing system security scans (AV/firewall state, autorun entries, AMSI providers) feeding the dashboard's risk scoring. Also implemented dark mode theming and the real-time alert-watching/demo-mode system.`,
    technologies: ['React 19', 'React Native', 'Expo', 'Leaflet', 'Supabase', 'PowerShell'],
    achievements: [
      'React Native/Expo companion app with live geolocation',
      'PowerShell system-security auditor feeding device risk scoring',
      'Real-time alert system with attack-simulation demo mode',
    ],
    links: { github: 'https://github.com/codesujeet/innovateyou' },
    tier: 'secondary',
  },
  {
    id: 'cottonx',
    title: 'CottonX',
    tagline: 'Multi-agent Web3 orchestration platform',
    period: 'Apr 2026 · Devclash Pune hackathon',
    role: 'Lead developer · 13/16 commits',
    description: `A multi-agent orchestration platform for managing autonomous Web3 agents — trading, contract deployment, NFT minting, social promotion — through natural-language chat, each agent holding its own on-chain wallet.

Built the core recursive multi-agent chat engine coordinating four specialized agents, wallet-management tooling (Coinbase CDP SDK, ethers.js) as modular handlers, and migrated the backend to GCP + Gemini + Firestore mid-hackathon. Deployed and verified smart contracts on Basescan as part of the live demo.`,
    technologies: ['TypeScript', 'Next.js', 'ethers.js', 'Coinbase CDP SDK', 'Gemini API', 'GCP'],
    achievements: [
      'Four-agent recursive chat orchestration engine',
      'Modular wallet/blockchain tooling usable by any agent',
      'Mid-hackathon backend migration to GCP + Gemini + Firestore',
      'Live smart-contract deployment verified on Basescan',
    ],
    links: { github: 'https://github.com/Reality373/CottonX' },
    tier: 'secondary',
  },
  {
    id: 'expert-advisors',
    title: 'Expert Advisors',
    tagline: 'Algorithmic trading systems for MetaTrader 5',
    period: 'Feb – Jun 2026',
    role: 'Primary developer · 9/15 commits',
    description: `Two custom algorithmic trading systems for MetaTrader 5, prototyped from TradingView Pine Script strategies into production MQL5: a Bollinger Band reversal/pullback EA with EMA-200 trend filtering and grid-based hedging recovery, and a moving-average breakout/pullback EA with a "sure-fire hedging" recovery grid.

Diagnosed and fixed critical grid-execution bugs (basket profit not triggering closes, grid chains breaking at fixed lot sizes), documented in a maintained bug-fix log.`,
    technologies: ['MQL5', 'Pine Script', 'MetaTrader 5'],
    achievements: [
      'Bollinger Band + EMA-200 reversal EA with hedging recovery grid',
      'Moving-average breakout EA with pending-order recovery grid',
      'Ported and validated strategy logic between Pine Script and MQL5',
    ],
    links: { github: 'https://github.com/Reality373/Expert_Advisors' },
    tier: 'secondary',
  },
  {
    id: 'chainpilot',
    title: 'ChainPilot',
    tagline: 'Autonomous on-chain agent platform',
    period: 'Apr 2026 · Devclash Pune hackathon',
    role: 'Contributor · 8/28 commits',
    description: `A platform for deploying natural-language-defined autonomous on-chain agents (e.g. "buy ETH if price drops 5%") with full explainability and user override, built on Next.js with a LangChain-powered orchestration backend.

Set up Firebase Authentication (OAuth) integration and initialized blockchain configuration (Sepolia testnet wiring), contributing to early architecture and documentation.`,
    technologies: ['Next.js', 'Firebase Auth', 'LangChain', 'Gemini 1.5 Flash', 'Solidity'],
    achievements: [
      'Firebase OAuth integration for the platform',
      'Sepolia testnet configuration and early architecture docs',
    ],
    links: { github: 'https://github.com/02-Shubham/DevClash_GoblinGang' },
    tier: 'secondary',
  },
  {
    id: 'floating-translator',
    title: 'Floating Translator',
    tagline: 'Zero-cost, fully offline on-screen translation tool',
    period: 'Mar 2026 · in progress',
    role: 'Sole developer · 3/3 commits',
    description: `A cross-platform "snapshot & overlay" translator that captures on-screen content, runs local OCR, and overlays a translation — designed to run 100% offline with no data leaving the device.

Authored the implementation plan and architecture, selecting Tesseract.js + Transformers.js with opus-mt ONNX models for a fully local WASM/WebGPU pipeline, and scaffolded the Chrome extension with a keyboard-triggered overlay workflow.`,
    technologies: ['TypeScript', 'Chrome Extensions API', 'Tesseract.js', 'Transformers.js (ONNX/WASM)'],
    achievements: [
      'Fully local OCR + translation pipeline — no cloud dependency',
      'Chrome extension scaffold with Alt+T triggered overlay',
    ],
    links: { github: 'https://github.com/Reality373/FloatingTranslator' },
    tier: 'secondary',
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    tagline: 'This site',
    period: 'May 2026 – present',
    role: 'Sole developer · 100%',
    description:
      'Personal portfolio built with Next.js, TypeScript, and Tailwind CSS — the site you\'re looking at.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    achievements: [],
    links: { github: 'https://github.com/Reality373/Portfolio_saif' },
    tier: 'minor',
  },
];

export const OTHER_UTILITIES = [
  {
    name: 'CMT AutoFiller',
    description:
      'Manifest V3 browser extension that fills Microsoft CMT paper submission forms from saved author and paper profiles, including co-authors, subject areas and the paper upload.',
  },
  {
    name: 'FiberOpticAdmin',
    description:
      'Local-only Next.js dashboard for managing the FiberOpticCalc Firebase project through the Admin SDK, bound to localhost behind a password.',
  },
  {
    name: 'Fedora Hyprland setup',
    description:
      'Keyboard-first Hyprland desktop configuration for Fedora with Material 3 theming, an installer script and a guide for 75% keyboards.',
  },
  {
    name: 'ZeroByte',
    description:
      'PySide6 desktop GUI for secure, certified disk wiping (drive detection, wipe engine, wipe-completion certificates) targeting NIST/DoD-style sanitization workflows.',
  },
  {
    name: 'VulnScan',
    description:
      'Windows PowerShell system security auditor — OS/.NET fingerprinting, AMSI provider enumeration, AV/firewall inspection, autorun analysis — with disk-image test fixtures.',
  },
  {
    name: 'Email Validator',
    description:
      'Node.js/TypeScript CLI wrapping deep-email-validator for regex/MX/SMTP/disposable-address checks.',
  },
];
