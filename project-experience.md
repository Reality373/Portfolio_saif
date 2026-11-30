# Saif Shikalgar (Reality373) — Project Experience & Technical Portfolio

> Compiled from Git commit history across all local repositories (author-filtered to `Reality373` / `15974saif@gmail.com`), tracked source files only (build artifacts, `node_modules`, and other `.gitignore`-excluded paths omitted). Intended as raw source material for a resume/portfolio — trim to fit space constraints. Updated 30 November 2026.

---

## 1. Skills Summary

**Languages:** Kotlin, TypeScript, JavaScript, Python, C, C++, Rust, Dart, MQL5 (algorithmic trading), Pine Script, SQL, Bash/PowerShell

**Embedded Systems & IoT:** ESP32 (Arduino core, FreeRTOS, TWAI/CAN), STM32 (HAL, CMSIS, bare-metal C/C++), CAN bus protocol design & DBC parsing, real-time sensor interfacing (IMU/BNO08x/MPU6886, Hall-effect speed sensors, AS5600 magnetic encoders, BLE/BMS telemetry), FreeRTOS task design, register-level driver development

**Mobile Development:** Native Android (Kotlin, Jetpack Compose, MVVM), Kotlin Multiplatform, Flutter, React Native / Expo

**Frontend:** React, Next.js, Vite, Tailwind CSS, Framer Motion, Zustand, Radix UI, Leaflet (interactive maps)

**Backend & Cloud:** Node.js/Express, FastAPI, Firebase (Firestore, Auth, Cloud Functions, Remote Config), Supabase (Postgres, Auth, RLS), Google Cloud Platform, Docker & Docker Compose, REST API design, WebSockets

**AI / Machine Learning:** PyTorch, OpenAI CLIP (zero-shot classification), YOLO/Ultralytics (object detection), EasyOCR, FAISS (vector search), LangChain, Google Gemini / OpenAI API integration, statistical anomaly detection (Mahalanobis distance, Isolation Forest evaluation)

**Blockchain / Web3:** Solidity, OpenZeppelin, ethers.js, Uniswap SDK, Coinbase Developer Platform (CDP) SDK, wallet/agent infrastructure

**Security:** Embedded/CAN-bus intrusion detection & prevention, network traffic simulation & attack injection (spoofing, fuzzing, DoS), Windows system security auditing (PowerShell), secure data-wiping engineering (NIST/DoD-style disk sanitization), OAuth/RLS-based access control

**Other:** Git/GitHub workflows, technical documentation & IEEE-format research writing (LaTeX), hackathon rapid prototyping, hardware bring-up & bench validation, algorithmic trading strategy design

---

## 2. Technologies at a Glance

| Category | Technologies |
|---|---|
| Languages | Kotlin, TypeScript/JavaScript, Python, C/C++, Rust, Dart, MQL5, Pine Script |
| Frontend | React, Next.js, Vite, Tailwind CSS, Framer Motion, Zustand, Radix UI |
| Backend | Node.js, Express, FastAPI, Firebase Functions |
| Data/Auth | Firebase Firestore, Supabase (Postgres), SQLAlchemy, Firebase Auth, Google OAuth |
| AI/ML | PyTorch, CLIP, YOLOv8 (Ultralytics), EasyOCR, FAISS, LangChain, Gemini/OpenAI APIs |
| Embedded | ESP32 (FreeRTOS/TWAI), STM32 (HAL/CMSIS), Arduino, CAN bus, BLE |
| Mobile | Android (Kotlin/Compose), Kotlin Multiplatform, Flutter, React Native/Expo |
| Blockchain | Solidity, ethers.js, OpenZeppelin, Uniswap, Coinbase CDP |
| DevOps/Infra | Docker, Docker Compose, GCP, Firebase Hosting, Git |
| Security | CAN-IDS design, PowerShell auditing, disk sanitization, attack simulation |

---

## 3. Projects

### 3.1 CAN Firewall — Inline Automotive Intrusion Prevention System
*Research project · accepted for presentation at IEEE ICTBIG 2026 · Aug – Nov 2026*
**Repo:** `Reality373/CAN_Firewall` · **104 of 143 commits** (lead developer)

An inline, hardware-isolated Intrusion Prevention System for automotive CAN buses on an STM32F446RE, sitting between an untrusted segment and a protected one. Classical CAN has no source authentication or replay protection.

**My contributions:**
- Designed and implemented **Gate 1**, a deterministic policy engine: ID allowlist, direction, DLC, a per-ID bit-invariant payload mask, GCRA rate conformance and a flood-tier repeated-payload check.
- Designed and implemented **Gate 2**, an on-device Mahalanobis-distance anomaly detector over payload change and burst density, evaluated against an Isolation Forest baseline.
- Built a **native C++ benchmarking engine**, a **Python/Kvaser measurement bench** and a **Flask + SocketIO attack-simulation dashboard**.
- Wrote the accompanying **IEEE-format paper** as co-author.
- Performed hardware bring-up on a custom CAN carrier board (dual TJA1050 transceivers, level shifting).

**Measured results (complete processed HCRL replays on hardware):**
- Gate 1 blocked all 654,896 RPM-spoof, 582,725 of 597,250 gear-spoof (97.57%) and 6,679 of 6,681 fuzzing injections, delivering at least 99.95% of legitimate frames.
- Largest observed two-gate cost: **2,557 cycles (14.2 µs)**, 7.1% of the 200 µs design budget.
- Enabling both gates lowered gear blocking to 95.50% and cut legitimate delivery by 0.6–4.3 points (the timing-alarm bypass also differs), so **Gate 2 is disabled by default**.

**Tech stack:** C/C++ (STM32 HAL, CMSIS), bxCAN, Python, SocketCAN, Flask, SocketIO, LaTeX

---

### 3.2 FiberOpticCalc — Professional PON Network Design App (Android)
*Personal product, AuraByte Studios · Published on Google Play · Dec 2025 – present*
**Repo:** `Reality373/FiberOpticCalc` · **730+ commits** — sole developer

A native Android application for telecom engineers and field technicians to design and calculate optical power budgets for Passive Optical Networks. Google Play (`com.reality.fiberopticcalc`): **6.29K installs, 2.29K active devices, 1.62K monthly active users, 4.6★** (Play Console, September 2026).

**My contributions (sole developer, end-to-end):**
- Built a **recursive optical power-budget calculator** over a full PON component library (OLTs, 1:2–1:128 splitters, asymmetric couplers, ODFs, splices, ONTs), with the engine in a pure **Kotlin Multiplatform** module reused by a web portal.
- Implemented a **map-based network designer** (OSM/OSMDroid and Google Maps) with route bending and Haversine distances, and an **OTDR fault locator** with cycle detection.
- Implemented multi-identifier authentication (email, username, phone, Google One-Tap) backed by Firestore.
- Built the monetization stack: Google Play Billing, a Pro tier, and **server-authoritative export credits** in Cloud Functions with AdMob server-side verification.
- Shipped a Pro-gated web portal on Firebase Hosting (fiber.aurabyte.pro) and ran security, privacy and Android-quality audits with automated tests.

**Tech stack:** Kotlin, Jetpack Compose, Kotlin Multiplatform, Firebase, Cloud Functions, Google Play Billing, TypeScript, OSMDroid, Google Maps SDK

---

### 3.3 Abhyuday E-BAJA — Drive-by-Wire & Vehicle Telemetry System
*Team Abhyuday Racing (aBAJA) · Technical Lead & Department Head · Jan 2025 – present, two seasons*
**Repos:** `Reality373/Abhyuday_DBW` (2025 season, 26/40 commits) · `Reality373/Abhyuday_DBW_2026` (2026 season, 35/87 commits) · `Reality373/DBW_2026_LOG` (4/4 commits, sole author)

Drive-by-wire (throttle, brake and steer) and telemetry system for an autonomous BAJA vehicle.

**My contributions:**
- Implemented **steer-by-wire and throttle-by-wire ECU logic on FreeRTOS** over CAN.
- Built a **brake-by-wire controller** with dual-stage bang-bang actuation and CAN-based safety monitoring.
- Wrote **sensor drivers**: Hall-effect wheel speed, AS5600 magnetic encoder, BNO08x/MPU6886 IMUs via direct I2C register access, and a FlySky IBUS-to-CAN bridge with failsafe scaling.
- Set up the **NVIDIA Jetson Orin NX** compute node, with CAN autostart and systemd services.
- Built an IMU/telemetry web dashboard over WebSockets and **BLE BMS telemetry** after reverse-engineering a JBD/Xiaoxiang protocol.
- Kept a standalone engineering journal of bring-up and root-cause debugging.

**Results:** 1st Place Autonomous Emergency Braking, aBAJA 2026 (100/100; 6.2 m halt) · overall Top 5 · 1st Place Manufacturing Excellence · 1st Runner-Up MATLAB Advanced Simulation · 1st Place Adaptive Cruise Control, aBAJA 2025 · about 50% DBW hardware cost reduction.

**Tech stack:** C/C++ (Arduino/ESP-IDF, STM32 HAL), ESP32 (WROOM, C3, S3), STM32 Nucleo, Jetson Orin NX, FreeRTOS, TWAI/CAN, BLE, Python

---

### 3.4 CYO Image Search — Local-First Semantic Image Search Engine
*Personal project · Jan – Sep 2026*
**Repo:** `Reality373/Cyo_Image_Search` · **56 of 56 commits (100%)** — sole developer

A fully local semantic image search engine ("Cognitive Yield Orchestrator"): natural-language search over a personal photo library with no cloud upload.

**My contributions (sole developer):**
- Built the **FastAPI** backend with a SQLAlchemy indexing database and a **React + Vite + Tailwind** gallery.
- Integrated **CLIP**, **YOLOv8/RT-DETR** and **EasyOCR** into FAISS vector search, with tag-contradiction resolution.
- Added a repeatable benchmark, then fixed what it exposed: tag recall **0.603 → 0.718**, F1 0.459 → 0.503, peak GPU memory **1,956 → 1,121 MB**.
- Added pause/resume indexing with persisted jobs, and Docker Compose with GPU-aware CUDA setup.

**Tech stack:** Python, FastAPI, SQLAlchemy, PyTorch, CLIP, YOLOv8, EasyOCR, FAISS, React, Docker

---

### 3.5 Suraksha360 (innovateyou) — Cybersecurity Monitoring Dashboard + Mobile App
*Team project · Feb – Aug 2026*
**Repo:** `codesujeet/innovateyou` · **20 of 38 commits (~53%)**

A cybersecurity dashboard platform for SMBs providing device monitoring, threat detection, vulnerability tracking, and incident response from a single console, paired with a companion mobile app.

**My contributions:**
- Built the **React Native/Expo mobile companion app**, including upgrading to Expo SDK 54 and implementing dynamic map-circle scaling based on zoom for device geolocation views.
- Implemented **live device geolocation** end-to-end (multiple iterations to fix accuracy/reliability), integrated with the shared team backend.
- Wrote a **PowerShell-based "Advanced Security Auditor" payload script** that performs comprehensive system security scans (installed software, AV/firewall state, autorun entries, .NET/AMSI providers) and produces structured audit reports, feeding the dashboard's device risk scoring.
- Implemented **dark mode theming** and refactored the real-time alert-watching system, adding attack simulation and audible alert (siren) generation for the demo mode.
- Wrote the project's **README and setup documentation** covering architecture, tech stack, and environment configuration.

**Tech stack:** React 19, Vite, React Router, Leaflet/React-Leaflet, Supabase (Postgres, Auth, RLS), React Native, Expo, PowerShell

---

### 3.6 CottonX — Multi-Agent Web3 Orchestration Platform
*Hackathon project, built at Devclash Pune · Apr 2026*
**Repo:** `Reality373/CottonX` · **13 of 16 commits (81%)** — lead developer

A multi-agent orchestration platform letting users manage autonomous Web3 agents (trading, smart-contract deployment, NFT minting, social promotion) through natural-language chat, with each agent holding and managing its own on-chain wallet.

**My contributions:**
- Built the **core recursive multi-agent chat engine** and application layout, coordinating four specialized agents (market analysis, trade execution, smart-contract/infra, and marketing/NFT) through recursive inter-agent messaging.
- Implemented **wallet management and blockchain interaction tooling** (Coinbase CDP SDK, ethers.js) as modular handlers usable by any agent.
- Built **agent seeding, persona configuration, and testing utilities**, plus trading-tool handlers for Uniswap liquidity interaction.
- **Migrated the backend from its original stack to GCP + Gemini + Firestore** mid-hackathon and implemented the frontend's wallet-connection provider layer.
- Deployed and verified smart contracts on Basescan (Base network) as part of the live demo.

**Tech stack:** TypeScript, Next.js, Express, ethers.js, Coinbase CDP SDK, OpenZeppelin, Google Gemini API, Firebase/Firestore, GCP

---

### 3.7 ChainPilot (DevClash_GoblinGang) — Autonomous On-Chain Agent Platform
*Hackathon project, built at Devclash Pune · Apr 2026*
**Repo:** `02-Shubham/DevClash_GoblinGang` · **8 of 28 commits**

A platform for deploying natural-language-defined autonomous on-chain agents (e.g., "buy ETH if price drops 5%") with full explainability and user override, built with a Next.js frontend and a LangChain-powered orchestration backend.

**My contributions:**
- Set up **Firebase Authentication** (OAuth) integration for the platform.
- Initialized **blockchain configuration** (Sepolia testnet wiring) and contributed to early project documentation and architecture specs.

**Tech stack:** Next.js 16, Tailwind v4, Node.js, Firebase Admin/Auth/Firestore, LangChain, Gemini 1.5 Flash, Solidity (Sepolia)

---

### 3.8 Expert Advisors — Algorithmic Trading Systems (MetaTrader 5)
*Personal project · Feb – Jun 2026*
**Repo:** `Reality373/Expert_Advisors` · **9 of 15 commits** — primary developer

Two custom algorithmic trading systems (Expert Advisors) for MetaTrader 5, prototyped from TradingView Pine Script strategies into production MQL5.

**My contributions:**
- Designed and implemented the **BB Trigger Grid EA**: a Bollinger Band reversal/pullback entry system with an EMA-200 trend filter and a grid-based hedging recovery mechanism, rewritten from an earlier class-based architecture into a simplified, single-instance procedural design for reliability.
- Designed and implemented the **MA Grid EA**: a moving-average breakout/pullback strategy with a "sure-fire hedging" recovery grid using pending stop orders.
- Diagnosed and fixed **critical grid-execution bugs** (basket profit not triggering closes; grid chain breaking at fixed lot sizes) documented in a maintained bug-fix log.
- Ported and validated strategy logic between **TradingView Pine Script and native MQL5**.

**Tech stack:** MQL5, Pine Script, MetaTrader 5

---

### 3.9 Floating Translator — Zero-Cost On-Screen Translation Tool
*Personal project (in progress) · Mar 2026*
**Repo:** `Reality373/FloatingTranslator` · **3 of 3 commits (100%)** — sole developer

A cross-platform "snapshot & overlay" translator that captures on-screen content, runs local OCR, and overlays a translation — designed to run 100% offline with no data leaving the device. Phase 1 targets a browser extension; Phase 2 targets Android.

**My contributions:**
- Authored the full technical **implementation plan and architecture**, selecting Tesseract.js (OCR) + Transformers.js with `opus-mt` ONNX models (translation) for a fully local, WASM/WebGPU-based pipeline.
- Scaffolded the **Chrome extension** (manifest, background/content/offscreen scripts, popup UI) implementing screen capture and a keyboard-triggered (`Alt+T`) overlay workflow.

**Tech stack:** JavaScript/TypeScript, Chrome Extensions API, Tesseract.js, Transformers.js (ONNX/WASM)

---

### 3.10 Portfolio Website
*Personal project · May 2026 – present*
**Repo:** `Reality373/Portfolio_saif` · **30 of 30 commits (100%)** — sole developer

Personal portfolio (saifx.space) with project case studies, a field-notes library and interactive CAN and braking demos.

**Tech stack:** Next.js, TypeScript, Tailwind CSS, Framer Motion

---

### 3.11 NLP Experiments
*Personal learning project · Jan 2026*
**Repo:** `Reality373/NLP` · **2 of 2 commits** — sole author

Small-scale natural language processing experiments in Python (exploratory/learning repo).

**Tech stack:** Python

---

### 3.12 Speed Demon 2026 — Performance Rust
*Competition, solo (team Roschefein) · Oct – Nov 2026*
**Repo:** `Roschefein_SpeedDemon` · **91 commits**

- Four **standard-library-only** Rust solvers: log ingestion, text indexing, CSV joins, shortest paths.
- Ingestion: 32.0 s Python reference → **24 ms** on the official scoring box.
- Public board at code freeze: ingest 30th/134, CSV join 31st/111, index 40th/104, paths 43rd/113.

**Tech stack:** Rust, AVX2, mmap, Linux, Docker

---

### 3.13 LockedIN — Goal Countdown Wallpapers (Android)
*Personal project, in development · Sep – Oct 2026* · **93 commits**, sole developer

- Kotlin Multiplatform core under a Jetpack Compose app with 30 procedural themes, routines, streaks and widgets.
- Fixed a backup-safety bug so a detected corruption no longer overwrites good daily copies.
- 211 passing tests at the October audit, followed by 16 backup regression tests.

---

### 3.14 BillStudio — Offline-First GST Billing
*In development · Nov 2026* · product owner & developer

- Flutter app for GST invoicing, stock, expenses and reports; integer-paise money maths; Supabase backend with row-level security and edge functions.
- 131 host tests passing; tenant isolation checked with a 9-check script.

---

### 3.15 Dum — Interactive Cooking Story
*Personal project · Nov 2026* · **131 commits** · live at hyderabadi-biryani.vercel.app
**Repo:** `Reality373/TheBiryani`

- Zero-build, zero-dependency web piece across twelve chapters (ES modules, SVG, CSS, Web Audio).
- Cut a heavy scene from 108 ms to 16.6 ms per frame; keyboard and tap alternatives for every drag.

---

### 3.16 PACT — Saved Reels to Actions (Android)
*Early build · Sep – Nov 2026* · **43 commits**, sole developer

- Share-sheet capture flow in Kotlin and Jetpack Compose against a simulated processing layer; the extraction backend is designed, not built.
- 128 unit tests and 13 instrumented tests at the capture milestone.

---

## 4. Other Notable Utilities

- **CMT AutoFiller** — Manifest V3 extension that fills Microsoft CMT submission forms from saved author and paper profiles.
- **FiberOpticAdmin** — local-only Next.js dashboard for the FiberOpticCalc Firebase project.
- **Fedora Hyprland setup** — keyboard-first desktop configuration with Material 3 theming and an installer.

Standalone tools without Git history:

- **ZeroByte** — a PySide6 desktop GUI for secure, certified disk wiping (drive detection, wipe engine, and wipe-completion certificate generation), aimed at NIST/DoD-style data sanitization workflows.
- **VulnScan** — a Windows PowerShell system security auditor (OS/.NET fingerprinting, AMSI provider enumeration, installed AV/firewall rule inspection, autorun analysis) plus disk-image test fixtures for validating the scanner.
- **Email Validator** — a small Node.js/TypeScript CLI utility wrapping `deep-email-validator` for regex/MX/SMTP/disposable-address checks.

*(Note: `WiFiDuck` present in the workspace is an unmodified clone of the open-source `SpacehuhnTech/WiFiDuck` project — no personal commits — and is excluded from this portfolio.)*

---

## 5. Quantifiable Contributions

| Project | My Commits | Total Commits | Share | Active Period | Role |
|---|---|---|---|---|---|
| FiberOpticCalc | 762 | 773 | 99% | Jan 2026 – present | Sole developer |
| CAN Firewall | 104 | 143 | 73% | Aug – Nov 2026 | Lead developer |
| Abhyuday_DBW_2026 | 35 | 87 | 40% | May – Aug 2026 | Core contributor |
| Cyo_Image_Search | 56 | 56 | 100% | Jan – Sep 2026 | Sole developer |
| Abhyuday_DBW (2025) | 26 | 40 | 65% | Jun 2025 – Jan 2026 | Core contributor |
| innovateyou (Suraksha360) | 20 | 38 | 53% | Feb – Aug 2026 | Core contributor |
| CottonX | 13 | 16 | 81% | Apr 2026 (hackathon) | Lead developer |
| DevClash_GoblinGang (ChainPilot) | 8 | 28 | 29% | Apr 2026 (hackathon) | Contributor |
| Expert_Advisors | 9 | 15 | 60% | Feb – Jun 2026 | Primary developer |
| Portfolio_saif | 30 | 30 | 100% | May – Sep 2026 | Sole developer |
| DBW_2026_LOG | 4 | 4 | 100% | May 2026 | Sole author |
| FloatingTranslator | 3 | 3 | 100% | Mar 2026 | Sole developer |
| NLP | 2 | 2 | 100% | Jan 2026 | Sole author |
| TheBiryani (Dum) | 131 | 131 | 100% | Nov 2026 | Creator |
| LockedIN | 93 | 93 | 100% | Sep – Oct 2026 | Sole developer |
| Roschefein_SpeedDemon | 91 | 91 | 100% | Oct – Nov 2026 | Solo |
| Billing-tool (BillStudio) | 77 | 77 | 100% | Nov 2026 | Product owner & developer |
| PACT | 43 | 43 | 100% | Sep – Nov 2026 | Sole developer |

The rows above are a selection. Across 26 repositories, 1,505 unique commits were authored between 24 June 2025 and 30 November 2026.

**Headline numbers for resume use:**
- **1,500+ commits** since mid-2025, spanning embedded systems, mobile, web, performance Rust and AI/ML.
- One **published Google Play app** (6.29K installs, September 2026) built solo, and a CAN firewall paper **accepted at IEEE ICTBIG 2026**.
- Contributed to **2 hackathon projects** (CottonX, ChainPilot) built at Devclash Pune within 48-hour timeframes, including live smart-contract deployment to a public testnet/mainnet explorer (Basescan).
- Delivered a two-season embedded **drive-by-wire vehicle control system** (throttle/brake/steer-by-wire over CAN with FreeRTOS), including custom sensor drivers written without vendor libraries (direct I2C register access).

*Counting scope: FiberOpticCalc counts all branches (590 of its 762 are on `master`); CAN Firewall counts the checked-out branch only, because one pack file has no index; older rows count the default branch.*

*Note on methodology: commit/line counts are derived directly from `git log`/`git shortlog` filtered by author email/username, counting only Git-tracked files (respecting each repo's `.gitignore`). Raw insertion/deletion line counts were intentionally omitted from the summary table above where repositories mix in generated build artifacts (e.g., `.o`/`.d`/`.su` compiler output committed in early embedded repos) or vendored libraries, which would inflate hand-written LOC figures — use commit counts and the qualitative contribution notes above as the more reliable resume metric.*

---


