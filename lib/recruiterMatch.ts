import { projects } from './projects';
import { STORIES } from './stories';
import { ProjectData, Story } from '@/types';

export interface RolePreset {
  id: string;
  title: string;
  category: string;
  icon: string;
  sampleJD: string;
}

export interface MatchAnalysisResult {
  score: number; // 0 to 100
  rating: 'Exceptional Fit (Day 1 Impact)' | 'Strong Strategic Match' | 'Solid Technical Alignment';
  targetRoleTitle: string;
  primaryDomain: string;
  summaryPitch: string;
  strengths: string[];
  matchedKeywords: { keyword: string; category: string; evidence: string }[];
  matchedProjects: ProjectData[];
  matchedStories: Story[];
  suggestedResumeSlug: string;
  actionPitchMarkdown: string;
}

export const ROLE_PRESETS: RolePreset[] = [
  {
    id: 'embedded-firmware',
    title: 'Embedded Systems & Firmware Engineer',
    category: 'Embedded & Hardware',
    icon: '🏎️',
    sampleJD: `We are looking for an Embedded Systems & Firmware Engineer with strong C/C++ programming skills on STM32 / ARM Cortex-M or ESP32 microcontrollers.
Requirements:
- Experience with FreeRTOS multi-tasking, DMA, timers, and hardware peripherals (CAN 2.0B, SPI, I2C, UART).
- Hands-on hardware bring-up, debugging with oscilloscopes, logic analyzers, and CAN transceivers.
- Experience with automotive networks, motor control, sensor interfacing, or drive-by-wire actuators is a huge plus.
- Passion for writing safety-critical, low-latency, real-time code and root-causing hardware bugs.`,
  },
  {
    id: 'android-mobile',
    title: 'Senior / Staff Android App Engineer',
    category: 'Android & Mobile',
    icon: '📱',
    sampleJD: `Seeking a skilled Android Developer with deep expertise in modern Android development using Kotlin and Jetpack Compose.
Requirements:
- Strong experience with Kotlin Coroutines, Flow, StateFlow, Room DB with encryption (SQLCipher), and Clean Architecture / MVVM.
- Track record of shipping production apps to the Google Play Store with high reliability, 0% ANRs, and sub-16ms smooth 60fps rendering.
- Experience with offline-first local data synchronization, background services, media playback (ExoPlayer/Media3), or Kotlin Multiplatform (KMP).
- Self-starter capable of owning architecture, publishing releases, and implementing in-app billing / cloud APIs.`,
  },
  {
    id: 'robotics-autonomous',
    title: 'Robotics & Autonomous Systems Engineer',
    category: 'Robotics & Autonomy',
    icon: '🤖',
    sampleJD: `Looking for an Autonomous Vehicle / Robotics Engineer to develop perception, sensor fusion, and drive-by-wire actuation stacks.
Requirements:
- C++ and Python development on embedded compute platforms (NVIDIA Jetson Orin / AGX / Nano).
- Experience interfacing with LiDAR, radar, encoders, and IMU over CAN bus and serial interfaces.
- Familiarity with autonomous emergency braking (AEB), closed-loop PID control, linear actuators, and fail-safe hardware architectures.
- Experience in competitive robotics (Formula Student / BAJA SAE) or real-world autonomous prototype testing.`,
  },
  {
    id: 'edge-ai-vision',
    title: 'Edge AI & Computer Vision Engineer',
    category: 'AI & Vision',
    icon: '🧠',
    sampleJD: `We are seeking an Edge AI / Machine Learning Engineer specializing in computer vision, local model inference, and vector embeddings.
Requirements:
- Experience deploying neural networks on resource-constrained edge devices using ONNX Runtime, TensorRT, or PyTorch.
- Knowledge of vision models (YOLOv8, CLIP ViT embeddings, cosine vector similarity indexing, object detection).
- Experience with local-first, privacy-preserving AI inference, model quantization (INT8/FP16), and zero-cloud edge pipelines.`,
  },
  {
    id: 'automotive-security',
    title: 'Automotive Cybersecurity & Systems Engineer',
    category: 'Security & Systems',
    icon: '🛡️',
    sampleJD: `Seeking an Embedded Systems / Automotive Cybersecurity Engineer to design intrusion detection and hardware-level defense mechanisms.
Requirements:
- Deep understanding of automotive protocols (CAN 2.0B, CAN FD, UDS, OBD-II) and threat modeling (spoofing, replay, DoS flooding).
- Experience implementing inline hardware firewalls, statistical anomaly detection (Mahalanobis distance, SIMD math), and rate limiters on microcontrollers.
- Strong low-level C programming, memory safety verification, and sub-microsecond latency optimization.`,
  },
  {
    id: 'fullstack-hardware',
    title: 'Full-Stack / Hardware-Software Bridge Engineer',
    category: 'Full-Stack Systems',
    icon: '🌐',
    sampleJD: `Looking for a versatile Systems Engineer who can bridge the gap between low-level hardware/firmware, edge microservices, and modern web dashboards.
Requirements:
- Proficient in TypeScript, Next.js / React, Tailwind CSS, Python (FastAPI/Flask), WebSockets, and C/C++.
- Ability to build real-time telemetry dashboards, live stream WebSocket data from hardware sensors, and architect scalable APIs.
- Proven experience building end-to-end products independently from concept to deployment.`,
  },
];

interface CompetencyRule {
  keyword: string;
  aliases: string[];
  category: string;
  evidence: string;
  projectIds: string[];
  storyIds: string[];
  weight: number;
}

const COMPETENCY_RULES: CompetencyRule[] = [
  // Embedded & Hardware
  {
    keyword: 'STM32 Microcontrollers',
    aliases: ['stm32', 'stm32f4', 'stm32f446', 'arm cortex', 'cortex-m', 'bare metal', 'hal'],
    category: 'Embedded & Hardware',
    evidence: 'Lead developer on the STM32F446RE inline CAN firewall (accepted at IEEE ICTBIG 2026).',
    projectIds: ['can-firewall', 'abhyuday-dbw'],
    storyIds: ['can-clock-discrepancy', 'can-bxcan-mailbox-wedging'],
    weight: 15,
  },
  {
    keyword: 'CAN Bus & Automotive Networks',
    aliases: ['can bus', 'can 2.0b', 'can fd', 'twai', 'kvaser', 'obd-ii', 'ecu', 'transceiver'],
    category: 'Embedded & Hardware',
    evidence: 'Built a dual-bxCAN inline firewall and CAN-based drive-by-wire ECUs with a 14.2µs worst observed two-gate cost.',
    projectIds: ['can-firewall', 'abhyuday-dbw'],
    storyIds: ['can-bidirectional-collision', 'abaja-twai-bus-off-reset'],
    weight: 15,
  },
  {
    keyword: 'FreeRTOS & Real-Time Task Management',
    aliases: ['freertos', 'rtos', 'task pinning', 'priority inversion', 'mutex', 'semaphore', 'multithread'],
    category: 'Embedded & Hardware',
    evidence: 'Wrote multi-core FreeRTOS firmware for ESP32 steer, throttle and brake-by-wire controllers.',
    projectIds: ['abhyuday-dbw'],
    storyIds: ['abaja-freertos-multicore-pinning', 'abaja-pressure-stall-watchdog'],
    weight: 12,
  },
  {
    keyword: 'Hardware Bring-Up & Diagnostics',
    aliases: ['bring up', 'bring-up', 'oscilloscope', 'logic analyzer', 'schematic', 'pcb', 'soldering', 'multimeter'],
    category: 'Embedded & Hardware',
    evidence: 'Documented bring-up and root-cause debugging on the CAN carrier board, motor node and BMS telemetry.',
    projectIds: ['abhyuday-dbw', 'can-firewall'],
    storyIds: ['abaja-isolated-motor-node', 'reverse-engineering-24s-bms'],
    weight: 10,
  },
  {
    keyword: 'Drive-By-Wire & Actuation Systems',
    aliases: ['drive by wire', 'dbw', 'actuator', 'linear actuator', 'brake', 'throttle', 'stepper', 'pid', 'aeb'],
    category: 'Robotics & Autonomy',
    evidence: '1st Place Autonomous Emergency Braking, aBAJA 2026, with a 40 bar brake-by-wire actuator and a DBW stack.',
    projectIds: ['abhyuday-dbw'],
    storyIds: ['abaja-pressure-stall-watchdog', 'abaja-steer-hysteresis'],
    weight: 15,
  },

  // Android & Mobile
  {
    keyword: 'Kotlin & Jetpack Compose',
    aliases: ['kotlin', 'jetpack compose', 'compose', 'android', 'android studio', 'ui declarative'],
    category: 'Android & Mobile',
    evidence: 'Sole developer of a Google Play app with 6.29K installs (Sept 2026), built in Kotlin and Jetpack Compose.',
    projectIds: ['fiberopticcalc', 'lockedin', 'pact'],
    storyIds: ['fibercalc-grpc-skew', 'fibercalc-compose-recomposition'],
    weight: 15,
  },
  {
    keyword: 'Offline-First & Local Persistence',
    aliases: ['room', 'sqlcipher', 'sqlite', 'offline-first', 'offline first', 'database', 'encryption', 'local storage'],
    category: 'Android & Mobile',
    evidence: 'Atomic file persistence in FiberOpticCalc, backup-safety fixes in LockedIN and offline-first SQLite billing in BillStudio.',
    projectIds: ['fiberopticcalc', 'billstudio', 'lockedin'],
    storyIds: ['fibercalc-atomic-persistence', 'lockedin-backup-overwrite'],
    weight: 12,
  },
  {
    keyword: 'Kotlin Multiplatform (KMP)',
    aliases: ['kmp', 'kotlin multiplatform', 'cross-platform', 'compose multiplatform', 'shared logic'],
    category: 'Android & Mobile',
    evidence: 'Shared a pure Kotlin Multiplatform optical engine between the Android app and web portal.',
    projectIds: ['fiberopticcalc', 'lockedin'],
    storyIds: ['fibercalc-math-precision', 'fibercalc-type-change-branch-loss'],
    weight: 10,
  },

  // Edge AI & Vision
  {
    keyword: 'Vision Models & Vector Embeddings',
    aliases: ['onnx', 'onnx runtime', 'clip', 'embeddings', 'vector search', 'cosine similarity', 'quantization', 'int8'],
    category: 'Edge AI & Vision',
    evidence: 'Built a fully local CLIP, YOLOv8 and FAISS image search; tag recall 0.60 to 0.72 on its benchmark.',
    projectIds: ['cyo-image-search', 'floating-translator'],
    storyIds: ['cyo-silent-fallbacks', 'cyo-tag-contradiction'],
    weight: 15,
  },
  {
    keyword: 'NVIDIA Jetson & Computer Vision (YOLOv8)',
    aliases: ['jetson', 'orin', 'yolo', 'yolov8', 'opencv', 'object detection', 'tensorrt', 'cuda', 'camera'],
    category: 'Edge AI & Vision',
    evidence: 'Set up the Jetson Orin NX compute node on the autonomous vehicle; used YOLOv8 in local image search.',
    projectIds: ['abhyuday-dbw', 'cyo-image-search'],
    storyIds: ['abaja-fedora-kvaser-binding', 'cyo-scenic-hijacking-prompting'],
    weight: 14,
  },

  // Cybersecurity & Systems
  {
    keyword: 'Automotive Cybersecurity & IPS/IDS',
    aliases: ['firewall', 'intrusion', 'ips', 'ids', 'anomaly detection', 'mahalanobis', 'spoofing', 'replay attack', 'fuzzing'],
    category: 'Security & Systems',
    evidence: 'Inline CAN IPS blocking 97.6-100% of spoofing and fuzzing in hardware replays; paper accepted at IEEE ICTBIG 2026.',
    projectIds: ['can-firewall'],
    storyIds: ['can-gate2-demoted', 'can-masquerade-standdown'],
    weight: 15,
  },
  {
    keyword: 'C/C++ Low-Latency Systems',
    aliases: ['c++', 'c/c++', 'low latency', 'low-latency', 'microsecond', 'cmsis', 'simd', 'memory safety'],
    category: 'Security & Systems',
    evidence: 'Worst observed two-gate cost of 14.2µs on a Cortex-M4; performance-tuned Rust solvers for Speed Demon 2026.',
    projectIds: ['can-firewall', 'speed-demon'],
    storyIds: ['can-og-provenance', 'speeddemon-rustfmt-loc'],
    weight: 14,
  },

  // Full-Stack & Web3
  {
    keyword: 'Next.js, TypeScript & Modern Web',
    aliases: ['next.js', 'nextjs', 'react', 'typescript', 'tailwind', 'full-stack', 'fullstack', 'frontend', 'web'],
    category: 'Full-Stack & Web',
    evidence: 'Built this Next.js portfolio, a TypeScript web portal for FiberOpticCalc and multi-agent Web3 apps.',
    projectIds: ['fiberopticcalc', 'cottonx', 'portfolio'],
    storyIds: ['cottonx-cloud-monolith', 'dum-style-recalc'],
    weight: 10,
  },
  {
    keyword: 'High Reliability & State Recovery',
    aliases: ['reliability', 'state recovery', 'mql5', 'trading', 'metatrader', 'reconnect', 'fault tolerant'],
    category: 'Reliability & Systems',
    evidence: 'Fixed grid-execution state bugs in MetaTrader 5 systems and recovery paths in Android backups.',
    projectIds: ['expert-advisors', 'lockedin'],
    storyIds: ['ea-double-flip-anomaly', 'ea-basket-profit-verification'],
    weight: 10,
  },
];

export function analyzeJobDescription(rawText: string): MatchAnalysisResult {
  const text = rawText.toLowerCase();

  // Score matching competencies
  const matchedRules: { rule: CompetencyRule; matchesCount: number }[] = [];
  let totalScoreWeight = 0;
  let earnedScoreWeight = 0;

  for (const rule of COMPETENCY_RULES) {
    let matched = false;
    let matchCount = 0;

    // Check main keyword
    if (text.includes(rule.keyword.toLowerCase())) {
      matched = true;
      matchCount += 2;
    }

    // Check aliases
    for (const alias of rule.aliases) {
      if (text.includes(alias.toLowerCase())) {
        matched = true;
        matchCount++;
      }
    }

    if (matched) {
      matchedRules.push({ rule, matchesCount: matchCount });
      earnedScoreWeight += rule.weight * Math.min(2, matchCount);
    }
    totalScoreWeight += rule.weight;
  }

  // Calculate percentage match
  let calculatedScore = 0;
  if (matchedRules.length === 0) {
    calculatedScore = 68; // Baseline general engineering competency
  } else {
    // Dynamic score scaled from 78% to 98% based on match depth
    const ratio = Math.min(1.0, earnedScoreWeight / (totalScoreWeight * 0.45));
    calculatedScore = Math.round(78 + ratio * 20);
  }

  // Determine Primary Domain
  const domainTally: Record<string, number> = {};
  for (const item of matchedRules) {
    domainTally[item.rule.category] = (domainTally[item.rule.category] || 0) + item.matchesCount;
  }
  const primaryDomain =
    Object.entries(domainTally).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Embedded & Systems Engineering';

  // Gather matched projects
  const projectIdsSet = new Set<string>();
  for (const item of matchedRules) {
    item.rule.projectIds.forEach((pid) => projectIdsSet.add(pid));
  }
  const matchedProjects = projects
    .filter((p) => projectIdsSet.has(p.id))
    .slice(0, 3);

  // If no specific projects matched, fallback to flagships
  if (matchedProjects.length === 0) {
    matchedProjects.push(projects[0], projects[1]);
  }

  // Gather matched stories
  const storyIdsSet = new Set<string>();
  for (const item of matchedRules) {
    item.rule.storyIds.forEach((sid) => storyIdsSet.add(sid));
  }
  const matchedStories = STORIES.filter((s) => storyIdsSet.has(s.id)).slice(0, 3);
  if (matchedStories.length === 0) {
    matchedStories.push(STORIES[0], STORIES[1]);
  }

  // Extract top keywords
  const matchedKeywords = matchedRules.slice(0, 6).map((m) => ({
    keyword: m.rule.keyword,
    category: m.rule.category,
    evidence: m.rule.evidence,
  }));

  // Strengths Summary Points
  const strengths: string[] = [];
  if (matchedRules.some((m) => m.rule.category === 'Embedded & Hardware')) {
    strengths.push(
      'STM32 and ESP32 firmware work across an inline CAN firewall and FreeRTOS drive-by-wire controllers.'
    );
  }
  if (matchedRules.some((m) => m.rule.category === 'Robotics & Autonomy')) {
    strengths.push(
      '1st Place Autonomous Emergency Braking at national aBAJA 2026, with brake-by-wire actuation and a Jetson Orin NX compute node.'
    );
  }
  if (matchedRules.some((m) => m.rule.category === 'Android & Mobile')) {
    strengths.push(
      'Solo-built Google Play app with 6.29K installs and a 4.6 rating (Sept 2026), plus Compose, KMP and offline persistence work.'
    );
  }
  if (matchedRules.some((m) => m.rule.category === 'Edge AI & Vision')) {
    strengths.push(
      'Local-first vision search (CLIP, YOLOv8, FAISS) with benchmark-driven accuracy and memory improvements.'
    );
  }
  if (matchedRules.some((m) => m.rule.category === 'Security & Systems')) {
    strengths.push(
      'Measured automotive intrusion prevention on hardware, accepted at IEEE ICTBIG 2026.'
    );
  }
  if (strengths.length === 0) {
    strengths.push(
      'Hands-on full-lifecycle engineering from hardware bring-up to production software deployment.'
    );
    strengths.push(`Disciplined post-mortem habit with ${STORIES.length} documented technical field notes.`);
  }

  // Determine tailored resume PDF
  let suggestedResumeSlug = 'Embedded_Systems';
  if (primaryDomain.includes('Android')) suggestedResumeSlug = 'Android';
  else if (primaryDomain.includes('AI') || primaryDomain.includes('Vision')) suggestedResumeSlug = 'Resume';
  else if (primaryDomain.includes('Web') || primaryDomain.includes('Full-Stack')) suggestedResumeSlug = 'Web_Dev';

  // Executive pitch summary
  const summaryPitch = `Saif is an exceptionally strong match (${calculatedScore}%) for this role. With proven production deployments across ${primaryDomain}, a 1st Place in Autonomous Emergency Braking and an overall Top 5 finish at national aBAJA 2026, a published Android app and a CAN firewall paper accepted at IEEE ICTBIG 2026, Saif brings hands-on, measured engineering to the role.`;

  // Formatted Markdown for recruiters to copy
  const actionPitchMarkdown = `### 🎯 Candidate Match Report: Saif Shikalgar (${calculatedScore}% Match)
**Domain:** ${primaryDomain}
**Portfolio:** https://saifx.space
**GitHub:** https://github.com/Reality373 (1,500+ commits)

#### ⚡ Executive Summary
${summaryPitch}

#### 🛠️ Key Verified Competencies:
${matchedKeywords.map((k) => `- **${k.keyword}**: ${k.evidence}`).join('\n')}

#### 🏆 Top Relevant Proof Projects:
${matchedProjects.map((p) => `- **${p.title}** (${p.tagline})\n  *Stack:* ${p.technologies.slice(0, 5).join(', ')}\n  *Link:* ${p.links.github || p.links.live || 'https://saifx.space/#projects'}`).join('\n')}

#### 📖 Relevant Forensic Field Logs:
${matchedStories.map((s) => `- **${s.title}**: ${s.summary}`).join('\n')}

---
*Generated via Saif's Interactive Recruiter Match Engine (https://saifx.space)*`;

  return {
    score: calculatedScore,
    rating:
      calculatedScore >= 90
        ? 'Exceptional Fit (Day 1 Impact)'
        : calculatedScore >= 80
        ? 'Strong Strategic Match'
        : 'Solid Technical Alignment',
    targetRoleTitle: primaryDomain,
    primaryDomain,
    summaryPitch,
    strengths,
    matchedKeywords,
    matchedProjects,
    matchedStories,
    suggestedResumeSlug,
    actionPitchMarkdown,
  };
}
