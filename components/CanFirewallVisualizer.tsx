'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaShieldAlt,
  FaCar,
  FaLaptopCode,
  FaCheck,
  FaTimes,
  FaPlay,
  FaUndo,
  FaBug,
  FaSkull,
  FaExclamationTriangle,
  FaMicrochip,
  FaBolt,
  FaSitemap,
  FaProjectDiagram,
  FaLayerGroup,
  FaArrowDown,
} from 'react-icons/fa';

export type AttackScenario =
  | 'NORMAL_TELEMETRY'
  | 'SPOOF_RPM'
  | 'FUZZ_ATTACK'
  | 'EARLY_REPLAY'
  | 'DIRECTION_VIOLATION';

type CheckKey = 'ALLOWLIST' | 'DIRECTION' | 'DLC' | 'MASK' | 'TIMING';

// Order matches the checks in the firmware's Gate 1.
const GATE1_CHECKS: { key: CheckKey; label: string; question: string; fail: string }[] = [
  {
    key: 'ALLOWLIST',
    label: 'ID Allowlist',
    question: 'Is this identifier in the commissioned table?',
    fail: 'UNKNOWN ID',
  },
  {
    key: 'DIRECTION',
    label: 'Direction Policy',
    question: 'May this identifier travel from this side?',
    fail: 'WRONG DIRECTION',
  },
  {
    key: 'DLC',
    label: 'Data Length',
    question: 'Does the DLC match the policy entry?',
    fail: 'DLC MISMATCH',
  },
  {
    key: 'MASK',
    label: 'Invariant Bit Mask',
    question: 'Do the bits that never vary in benign traffic still match? (2+ differences drop)',
    fail: 'MASK VIOLATION',
  },
  {
    key: 'TIMING',
    label: 'Rate Conformance',
    question: 'Does the arrival time fit the GCRA schedule and its early-arrival floor?',
    fail: 'TOO EARLY',
  },
];

const GATE2_STEP = GATE1_CHECKS.length + 1;
const FORWARD_STEP = GATE1_CHECKS.length + 2;

interface ScenarioConfig {
  id: AttackScenario;
  title: string;
  frameId: string;
  payload: string;
  sourceNode: string;
  sourceType: 'TRUSTED' | 'COMPROMISED';
  sourceDesc: string;
  failedCheck: CheckKey | null;
  reason: string;
  cost: string;
  actionSummary: string;
}

const SCENARIOS: Record<AttackScenario, ScenarioConfig> = {
  NORMAL_TELEMETRY: {
    id: 'NORMAL_TELEMETRY',
    title: 'Benign Periodic Frame',
    frameId: '0x329',
    payload: '40 A1 7F 14 11 20 00 14',
    sourceNode: 'Expected ECU',
    sourceType: 'TRUSTED',
    sourceDesc: 'Commissioned identifier at its normal period',
    failedCheck: null,
    reason: 'All five Gate 1 checks pass.',
    cost: '1.75 µs full Gate 1 check (315 cycles, boot loop)',
    actionSummary: 'Forwarded to the protected bus.',
  },
  SPOOF_RPM: {
    id: 'SPOOF_RPM',
    title: 'RPM Spoofing (Payload Mask)',
    frameId: '0x316',
    payload: 'FF FF 21 00 00 00 00 00',
    sourceNode: 'Compromised OBD-II Port',
    sourceType: 'COMPROMISED',
    sourceDesc: 'Injected frames reusing a legitimate identifier',
    failedCheck: 'MASK',
    reason: 'The identifier is allowed, but two or more invariant payload bits disagree.',
    cost: 'Gate 1 live maximum 9.1 µs',
    actionSummary: 'Dropped by Gate 1, so Gate 2 never scores it.',
  },
  FUZZ_ATTACK: {
    id: 'FUZZ_ATTACK',
    title: 'Fuzzed Identifier (Allowlist)',
    frameId: '0x7DF',
    payload: 'AA BB CC DD EE',
    sourceNode: 'Rogue Diagnostic Fuzzer',
    sourceType: 'COMPROMISED',
    sourceDesc: 'External hardware sweeping identifiers',
    failedCheck: 'ALLOWLIST',
    reason: '0x7DF is not in the commissioned table, so no further check runs.',
    cost: '0.39 µs allowlist miss (71 cycles, boot loop)',
    actionSummary: 'Unknown identifier discarded at the first lookup.',
  },
  EARLY_REPLAY: {
    id: 'EARLY_REPLAY',
    title: 'Early Replay (Timing)',
    frameId: '0x329',
    payload: '40 A1 7F 14 11 20 00 14',
    sourceNode: 'Compromised Node',
    sourceType: 'COMPROMISED',
    sourceDesc: 'Valid-looking frame replayed 1 ms after the last one',
    failedCheck: 'TIMING',
    reason: 'A 1 ms gap is under the early-arrival floor of about 3.7 ms for this 10 ms identifier.',
    cost: 'Gate 1 live maximum 9.1 µs',
    actionSummary: 'Dropped on timing. A sustained flood raises a rate alarm and switches to a repeated-payload check.',
  },
  DIRECTION_VIOLATION: {
    id: 'DIRECTION_VIOLATION',
    title: 'Wrong-Side Diagnostic Reply (Test Policy)',
    frameId: '0x3A0',
    payload: '03 7F 22 31 00 00 00 00',
    sourceNode: 'Compromised Gateway',
    sourceType: 'COMPROMISED',
    sourceDesc: 'Protected-side reply ID injected from the untrusted side',
    failedCheck: 'DIRECTION',
    reason: 'The test policy only allows 0x3A0 from the protected side outwards.',
    cost: 'Latency not measured',
    actionSummary: 'Shows the direction rule. The replayed vehicle trace routes are all bidirectional; restrictions need a CAN matrix.',
  },
};

const SCENARIO_BUTTONS = [
  {
    id: 'NORMAL_TELEMETRY' as const,
    label: 'Benign Frame',
    badge: 'Forwarded',
    note: '0x329 at its normal period passes every Gate 1 check.',
    Icon: FaPlay,
  },
  {
    id: 'SPOOF_RPM' as const,
    label: 'RPM Spoofing',
    badge: 'Payload Mask',
    note: '0x316 is allowed, but the injected payload breaks invariant bits.',
    Icon: FaSkull,
  },
  {
    id: 'FUZZ_ATTACK' as const,
    label: 'Identifier Fuzz',
    badge: 'Allowlist',
    note: '0x7DF is not a commissioned identifier.',
    Icon: FaBug,
  },
  {
    id: 'EARLY_REPLAY' as const,
    label: 'Early Replay',
    badge: 'Timing',
    note: 'A copy of a valid frame arrives far ahead of schedule.',
    Icon: FaExclamationTriangle,
  },
  {
    id: 'DIRECTION_VIOLATION' as const,
    label: 'Wrong-Side Diagnostic Reply',
    badge: 'Test Policy',
    note: '0x3A0 injected against its permitted direction.',
    Icon: FaMicrochip,
  },
];

const failIndex = (config: ScenarioConfig) =>
  GATE1_CHECKS.findIndex((check) => check.key === config.failedCheck);

export default function CanFirewallVisualizer() {
  const [selectedScenario, setSelectedScenario] = useState<AttackScenario>('NORMAL_TELEMETRY');
  const [activeTab, setActiveTab] = useState<'PIPELINE' | 'DECISION_TREE'>('PIPELINE');
  const [stage, setStage] = useState<'IDLE' | 'TRANSMITTING' | 'GATE1' | 'DECIDED'>('IDLE');
  const [treeActiveStep, setTreeActiveStep] = useState<number>(0);
  const [engineRPM, setEngineRPM] = useState(2800);
  const [stats, setStats] = useState({ passed: 0, blocked: 0 });
  const [runId, setRunId] = useState(0);
  const timeoutRefs = useRef<NodeJS.Timeout[]>([]);

  const active = SCENARIOS[selectedScenario];
  const passed = active.failedCheck === null;
  const activeFailIndex = failIndex(active);
  const visibleChecks = passed ? GATE1_CHECKS : GATE1_CHECKS.slice(0, activeFailIndex + 1);
  const inspecting = stage === 'IDLE' || stage === 'TRANSMITTING';

  const clearAllTimeouts = () => {
    timeoutRefs.current.forEach((t) => clearTimeout(t));
    timeoutRefs.current = [];
  };

  useEffect(() => {
    return () => clearAllTimeouts();
  }, []);

  const triggerRun = (scenarioKey: AttackScenario) => {
    clearAllTimeouts();
    setSelectedScenario(scenarioKey);
    const config = SCENARIOS[scenarioKey];
    setRunId((prev) => prev + 1);
    setStage('TRANSMITTING');
    setTreeActiveStep(0);

    // Tree step traversal animation
    const stepDuration = 250;
    const maxSteps = config.failedCheck === null ? FORWARD_STEP : failIndex(config) + 1;

    for (let s = 1; s <= maxSteps; s++) {
      const ts = setTimeout(() => {
        setTreeActiveStep(s);
      }, s * stepDuration);
      timeoutRefs.current.push(ts);
    }

    // Step 1: Transmit along CAN wire in 0.7s
    const t1 = setTimeout(() => {
      setStage('GATE1');

      // Step 2: Gate 1 inspection (0.9s)
      const t2 = setTimeout(() => {
        setStage('DECIDED');
        if (config.failedCheck !== null) {
          setStats((prev) => ({ ...prev, blocked: prev.blocked + 1 }));
          return;
        }
        setEngineRPM(3200);
        setStats((prev) => ({ ...prev, passed: prev.passed + 1 }));
        const t3 = setTimeout(() => setEngineRPM(2800), 2500);
        timeoutRefs.current.push(t3);
      }, 900);
      timeoutRefs.current.push(t2);
    }, 700);
    timeoutRefs.current.push(t1);
  };

  const resetPipeline = () => {
    clearAllTimeouts();
    setStage('IDLE');
    setTreeActiveStep(0);
    setEngineRPM(2800);
  };

  return (
    <div className="bg-ink-900 border border-ink-600 rounded-md p-4 sm:p-7 md:p-8 shadow-xl select-none">
      {/* Header & Specs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-mono text-xs text-trace uppercase tracking-wider font-semibold">
              STM32F446RE · Inline CAN Firewall
            </span>
            <span className="bg-trace/15 text-trace border border-trace/30 text-[9px] font-mono px-1.5 py-0.5 rounded-xs">
              Gate 1 max observed 9.1 µs
            </span>
          </div>
          <h3 className="font-display font-semibold text-xl sm:text-2xl text-paper">
            CAN Bus Hardware Firewall &amp; Decision Tree
          </h3>
          <p className="text-paper-muted text-xs font-mono mt-0.5 max-w-xl">
            Illustrative walkthrough with example payloads, not live hardware. Check order follows the firmware; timings are from the bench measurements.
          </p>
        </div>

        {/* View Switcher & Live Stats */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Toggle Tab Group */}
          <div className="bg-ink-950 p-1 rounded-sm border border-ink-600 flex items-center gap-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setActiveTab('PIPELINE')}
              className={`px-3 py-1.5 rounded-xs transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'PIPELINE'
                  ? 'bg-trace text-ink-950 font-semibold shadow-xs'
                  : 'text-paper-muted hover:text-paper'
              }`}
            >
              <FaLayerGroup size={11} />
              <span>Live Pipeline</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('DECISION_TREE')}
              className={`px-3 py-1.5 rounded-xs transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'DECISION_TREE'
                  ? 'bg-amber text-white dark:text-ink-950 font-semibold shadow-xs'
                  : 'text-paper-muted hover:text-paper'
              }`}
            >
              <FaProjectDiagram size={11} />
              <span>Decision Tree</span>
            </button>
          </div>

          {/* Engine Telemetry Box (Non-editable, cursor-default) */}
          <div className="bg-ink-950 px-3 py-1.5 rounded-sm border border-ink-600 font-mono text-xs flex items-center gap-2.5 cursor-default select-none">
            <FaCar className="text-trace text-sm" />
            <div>
              <div className="text-paper-dim text-[9px] uppercase tracking-wider">ENGINE ECU</div>
              <div className="text-paper font-semibold text-xs">{engineRPM} RPM</div>
            </div>
          </div>

          {/* Blocked Frames Counter */}
          <div className="bg-ink-950 px-3 py-1.5 rounded-sm border border-ink-600 font-mono text-xs flex items-center gap-2.5 cursor-default select-none">
            <FaShieldAlt className="text-amber text-sm" />
            <div>
              <div className="text-paper-dim text-[9px] uppercase tracking-wider">THIS SESSION</div>
              <div className="text-amber font-semibold text-xs">
                {stats.blocked} blocked · {stats.passed} passed
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* VIEW 1: Live Hardware Pipeline Arena */}
      {activeTab === 'PIPELINE' && (
        <div className="space-y-6 mb-6">
          <div className="relative w-full h-48 sm:h-56 bg-ink-950 border border-ink-600 rounded-md overflow-hidden p-3 sm:p-6 flex items-center justify-between shadow-inner select-none">
            {/* Connecting CAN Differential Bus Lines */}
            <div className="absolute inset-x-10 sm:inset-x-16 top-1/2 -translate-y-1/2 h-1 bg-ink-700 z-0">
              <div
                className={`absolute inset-0 transition-opacity duration-300 ${
                  stage === 'TRANSMITTING' || stage === 'GATE1'
                    ? 'opacity-100 bg-gradient-to-r from-trace via-amber to-trace animate-pulse'
                    : 'opacity-30 bg-ink-600'
                }`}
              />
            </div>

            {/* Node 1: Dynamic Source Transmitter */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-16 h-20 sm:w-24 sm:h-24 rounded-md border-2 flex flex-col items-center justify-center p-2 shadow-lg transition-all ${
                  active.sourceType === 'COMPROMISED'
                    ? 'border-red-500 bg-red-950/40 shadow-[0_0_20px_rgba(239,68,68,0.35)]'
                    : 'border-trace bg-trace/10 shadow-[0_0_20px_rgba(76,201,240,0.25)]'
                }`}
              >
                {active.sourceType === 'COMPROMISED' ? (
                  <FaSkull className="text-red-400 text-lg sm:text-2xl mb-1 animate-pulse" />
                ) : (
                  <FaLaptopCode className="text-trace text-lg sm:text-2xl mb-1" />
                )}
                <span className="font-mono text-[8px] sm:text-[10px] text-paper font-bold text-center leading-tight">
                  {active.sourceNode}
                </span>
                <span
                  className={`text-[7px] sm:text-[8px] font-mono mt-0.5 font-semibold ${
                    active.sourceType === 'COMPROMISED' ? 'text-red-400' : 'text-green-400'
                  }`}
                >
                  {active.sourceType === 'COMPROMISED' ? 'INJECTION' : 'BENIGN SENDER'}
                </span>
              </div>
              <span className="text-[9px] font-mono text-paper-dim mt-1.5">Origin Node</span>
            </div>

            {/* Animated Traveling CAN Frame starting cleanly at Origin Node 1 (12%) */}
            <AnimatePresence mode="wait">
              {stage !== 'IDLE' && (
                <motion.div
                  key={`packet-${selectedScenario}-${runId}`}
                  className={`absolute top-1/2 -translate-y-1/2 z-20 px-2.5 py-1 rounded-sm flex items-center gap-1.5 shadow-xl font-mono text-[9px] sm:text-[10px] font-bold border ${
                    active.sourceType === 'COMPROMISED'
                      ? 'bg-red-500 text-white border-red-300 shadow-[0_0_20px_rgba(239,68,68,0.6)]'
                      : 'bg-trace text-ink-950 border-white shadow-[0_0_20px_rgba(76,201,240,0.6)]'
                  }`}
                  initial={{ left: '12%', scale: 0.65, opacity: 0 }}
                  animate={
                    stage === 'TRANSMITTING'
                      ? { left: '50%', scale: 1, opacity: 1 }
                      : stage === 'GATE1'
                      ? { left: '50%', scale: 1.15, opacity: 1 }
                      : passed
                      ? { left: '88%', scale: 1, opacity: 1 }
                      : { left: '50%', y: -45, opacity: 0, scale: 0.3 }
                  }
                  transition={{
                    duration: stage === 'TRANSMITTING' ? 0.7 : stage === 'DECIDED' ? 0.6 : 0.4,
                    ease: 'easeInOut',
                  }}
                  style={{ transform: 'translate(-50%, -50%)' }}
                >
                  <FaBolt className="text-[8px]" />
                  <span>{active.frameId}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Node 2: STM32 Firewall Core */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-24 h-24 sm:w-32 sm:h-32 rounded-md border-2 flex flex-col items-center justify-center p-2.5 sm:p-3 shadow-2xl transition-all ${
                  stage === 'GATE1'
                    ? 'border-trace bg-trace/15 shadow-[0_0_30px_rgba(76,201,240,0.4)]'
                    : stage === 'DECIDED' && !passed
                    ? 'border-red-500 bg-red-950/40 shadow-[0_0_30px_rgba(239,68,68,0.5)]'
                    : stage === 'DECIDED' && passed
                    ? 'border-green-500 bg-green-500/10 shadow-[0_0_30px_rgba(34,197,94,0.3)]'
                    : 'border-ink-600 bg-ink-900'
                }`}
              >
                <FaShieldAlt
                  className={`text-xl sm:text-3xl mb-1 transition-colors ${
                    stage === 'GATE1'
                      ? 'text-trace animate-pulse'
                      : stage === 'DECIDED' && !passed
                      ? 'text-red-400'
                      : stage === 'DECIDED' && passed
                      ? 'text-green-400'
                      : 'text-trace'
                  }`}
                />
                <span className="font-mono text-[9px] sm:text-[11px] text-paper font-bold text-center leading-tight">
                  FIREWALL CORE
                </span>
                <span className="text-[8px] font-mono text-trace">STM32F446RE</span>
                <span className="text-[7px] font-mono text-paper-dim mt-0.5">Gate 1 active</span>
              </div>
              <span className="text-[9px] font-mono text-paper-dim mt-1.5">Inline Bridge</span>
            </div>

            {/* Node 3: Safety-Critical Vehicle ECUs */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-16 h-20 sm:w-24 sm:h-24 rounded-md border-2 flex flex-col items-center justify-center p-2 shadow-lg transition-all ${
                  stage === 'DECIDED' && passed
                    ? 'border-green-500 bg-green-500/20 shadow-[0_0_25px_rgba(34,197,94,0.4)]'
                    : 'border-ink-600 bg-ink-900'
                }`}
              >
                <FaCar className="text-paper-muted text-lg sm:text-2xl mb-1" />
                <span className="font-mono text-[8px] sm:text-[10px] text-paper font-bold text-center leading-tight">
                  ENGINE / BRAKE
                </span>
                <span
                  className={`text-[7px] sm:text-[8px] font-mono mt-0.5 font-semibold ${
                    stage === 'DECIDED' && passed ? 'text-green-400' : 'text-paper-dim'
                  }`}
                >
                  PROTECTED BUS
                </span>
              </div>
              <span className="text-[9px] font-mono text-paper-dim mt-1.5">Actuators</span>
            </div>
          </div>

          {/* Gate Decision Breakdown Panel */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Gate 1: Deterministic Policy Engine */}
            <div
              className={`p-4 rounded-md border transition-all ${
                stage === 'GATE1'
                  ? 'border-trace bg-trace/10'
                  : stage === 'DECIDED' && !passed
                  ? 'border-red-500/80 bg-red-950/20'
                  : 'border-ink-600 bg-ink-950/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-ink-600/70 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-trace" />
                  <span className="font-mono text-xs font-semibold text-paper">
                    Gate 1: Policy &amp; Rate Engine
                  </span>
                </div>
                <span className="font-mono text-[10px] text-trace shrink-0">Default</span>
              </div>

              <div className="space-y-1.5 font-mono text-xs">
                {GATE1_CHECKS.map((check, index) => {
                  const failed = check.key === active.failedCheck;
                  const reached = passed || index <= activeFailIndex;
                  return (
                    <div key={check.key} className="flex items-center justify-between gap-2">
                      <span className="text-paper-muted">
                        {index + 1}. {check.label}:
                      </span>
                      <span
                        className={`font-semibold flex items-center gap-1 text-right ${
                          inspecting || !reached
                            ? 'text-paper-dim'
                            : failed
                            ? 'text-red-700 dark:text-red-400'
                            : 'text-green-700 dark:text-green-400'
                        }`}
                      >
                        {inspecting ? (
                          '...'
                        ) : !reached ? (
                          'NOT REACHED'
                        ) : failed ? (
                          <>
                            <FaTimes size={10} /> {check.fail}
                          </>
                        ) : (
                          <>
                            <FaCheck size={10} /> PASS
                          </>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="font-mono text-[11px] text-paper-dim leading-relaxed mt-3">
                {stage === 'DECIDED' ? active.reason : 'Pick a scenario to run it through the checks.'}
              </p>
            </div>

            {/* Gate 2: Mahalanobis Anomaly Engine */}
            <div className="p-4 rounded-md border border-dashed border-ink-600 bg-ink-950/60">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-ink-600/70 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber" />
                  <span className="font-mono text-xs font-semibold text-paper">
                    Gate 2: Mahalanobis Anomaly Engine
                  </span>
                </div>
                <span className="font-mono text-[10px] text-amber shrink-0">Disabled by default</span>
              </div>

              <div className="space-y-1.5 font-mono text-xs">
                {[
                  ['Features', 'Payload delta, burst density'],
                  ['Rule when enabled', 'd² > τ = 41.77 (0.1% budget)'],
                  ['Both gates, max observed', '14.2 µs (2,557 cycles)'],
                  ['Gear spoof blocked', '97.57% → 95.50%'],
                  ['Legitimate delivery', '0.6–4.3 points lower'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-2">
                    <span className="text-paper-muted">{label}:</span>
                    <span className="font-semibold text-paper text-right">{value}</span>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[11px] text-paper-dim leading-relaxed mt-3">
                Full hardware replays favoured Gate 1 alone, so Gate 2 is opt-in. The timing-alarm bypass also differs between the two setups, so the loss is not Gate 2&apos;s alone.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: Interactive Animated Decision Tree */}
      {activeTab === 'DECISION_TREE' && (
        <div className="bg-ink-950 border border-ink-600 rounded-md p-4 sm:p-6 mb-6 select-none">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-ink-600/70 mb-5 gap-2">
            <div className="flex items-center gap-2">
              <FaSitemap className="text-amber" />
              <span className="font-mono text-xs font-semibold text-paper uppercase tracking-wider">
                Inspection Order
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] text-trace">
                Active Test: <strong className="text-paper">{active.title}</strong>
              </span>
              <button
                type="button"
                onClick={() => triggerRun(selectedScenario)}
                className="bg-amber text-ink-950 font-mono text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 hover:shadow transition-all"
              >
                <FaPlay size={8} /> Run Tree Inspection
              </button>
            </div>
          </div>

          {/* Hierarchical Decision Flow Chart */}
          <div className="flex flex-col items-center space-y-3 max-w-2xl mx-auto font-mono text-xs">
            {/* Step 0: Ingress CAN Frame Arrival */}
            <div className="w-full rounded-md p-3 text-center border transition-all border-trace bg-ink-900 shadow-md ring-1 ring-trace/40">
              <div className="text-[10px] text-trace font-semibold flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-trace animate-pulse" />
                <span>STEP 0 · INGRESS ARRIVAL</span>
              </div>
              <div className="font-bold text-paper text-sm mt-0.5">
                CAN Frame [{active.frameId}] · Payload ({active.payload})
              </div>
              <div className="text-[10px] text-paper-dim mt-0.5">
                Source: {active.sourceNode} ({active.sourceDesc})
              </div>
            </div>

            {/* Gate 1 checks, stopping at the one that fails */}
            {visibleChecks.map((check, index) => {
              const step = index + 1;
              const reached = treeActiveStep >= step;
              const failed = check.key === active.failedCheck;
              return (
                <div key={check.key} className="w-full flex flex-col items-center space-y-3">
                  <FaArrowDown className={`text-xs ${reached ? 'text-trace animate-bounce' : 'text-ink-600'}`} />
                  <div className="w-full grid sm:grid-cols-3 gap-2.5 items-center">
                    <div
                      className={`sm:col-span-2 p-3 rounded-md border transition-all ${
                        reached
                          ? failed
                            ? 'border-red-500 bg-red-950/30 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                            : 'border-trace bg-ink-900/90 shadow-sm'
                          : 'border-ink-600 bg-ink-900/40 opacity-60'
                      }`}
                    >
                      <div className="text-[10px] text-paper-dim uppercase">
                        Gate 1.{step} · {check.label}
                      </div>
                      <div className="font-semibold text-paper">{check.question}</div>
                    </div>
                    <div
                      className={`p-2.5 rounded-sm border text-center font-bold text-[11px] transition-all ${
                        reached
                          ? failed
                            ? 'border-red-500 bg-red-500/25 text-red-800 dark:text-red-300 animate-pulse'
                            : 'border-green-500/50 bg-green-500/15 text-green-800 dark:text-green-400'
                          : 'border-ink-600 text-paper-dim bg-ink-950'
                      }`}
                    >
                      {reached ? (failed ? `❌ DROP: ${check.fail}` : '✅ PASS') : 'Pending'}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Gate 2 is off unless enabled from the debug console */}
            {passed && (
              <div className="w-full flex flex-col items-center space-y-3">
                <FaArrowDown
                  className={`text-xs ${treeActiveStep >= GATE2_STEP ? 'text-amber animate-bounce' : 'text-ink-600'}`}
                />
                <div className="w-full p-3 rounded-md border border-dashed border-ink-600 bg-ink-900/40">
                  <div className="text-[10px] text-amber font-semibold">GATE 2 · OPT-IN ANOMALY SCORE</div>
                  <div className="font-semibold text-paper">
                    Skipped by default. When enabled: d² = (x−μ)ᵀ Σ⁻¹ (x−μ), drop if above τ = 41.77.
                  </div>
                </div>
                <FaArrowDown
                  className={`text-xs ${treeActiveStep >= FORWARD_STEP ? 'text-green-400 animate-bounce' : 'text-ink-600'}`}
                />
              </div>
            )}

            {/* Final Destination */}
            <div
              className={`w-full p-3 rounded-md border text-center transition-all ${
                passed
                  ? treeActiveStep >= FORWARD_STEP
                    ? 'border-green-500 bg-green-500/15 shadow-[0_0_20px_rgba(34,197,94,0.3)] text-green-800 dark:text-green-300'
                    : 'border-green-500/40 bg-green-950/15 text-paper-dim'
                  : 'border-red-500/50 bg-red-500/10 text-red-800 dark:text-red-400 shadow-inner'
              }`}
            >
              <div className="text-[10px] uppercase font-bold tracking-wider">
                {passed ? '✅ FORWARDED TO PROTECTED BUS' : '⛔ BLOCKED AT GATE 1'}
              </div>
              <div className="font-bold text-paper text-xs sm:text-sm mt-0.5">{active.cost}</div>
            </div>
          </div>
        </div>
      )}

      {/* Decision Summary Banner */}
      <div className="mb-6 select-none" aria-live="polite">
        <AnimatePresence mode="wait">
          {stage === 'DECIDED' && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`p-3 sm:p-4 rounded-sm font-mono text-xs border shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                passed
                  ? 'bg-green-500/15 border-green-500/60 text-green-800 dark:text-green-400'
                  : 'bg-red-500/20 border-red-500/70 text-red-800 dark:text-red-300'
              }`}
            >
              <div className="flex items-start sm:items-center gap-2.5">
                {passed ? (
                  <FaCheck className="text-sm shrink-0 mt-0.5 sm:mt-0" />
                ) : (
                  <FaShieldAlt className="text-base shrink-0 mt-0.5 sm:mt-0" />
                )}
                <div>
                  <span className="font-bold block mr-2">
                    <span className="uppercase tracking-wider">{passed ? 'Frame forwarded' : 'Frame blocked'}</span>
                    {' · '}
                    {active.cost}
                  </span>
                  <span>{active.actionSummary}</span>
                </div>
              </div>

              <div className="font-bold whitespace-nowrap bg-ink-950/80 px-2.5 py-1 rounded-xs border border-ink-600 self-start sm:self-auto">
                {passed ? 'Gate 1 Clear' : 'Gate 1 Drop'}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scenario Launchers */}
      <div className="space-y-3 select-none">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-paper-dim uppercase tracking-wider font-semibold">
            Select Test Scenario to Inject:
          </span>
          <button
            type="button"
            onClick={resetPipeline}
            className="font-mono text-[11px] text-paper-muted hover:text-paper flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <FaUndo size={10} /> Reset
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {SCENARIO_BUTTONS.map(({ id, label, badge, note, Icon }) => {
            const benign = SCENARIOS[id].failedCheck === null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => triggerRun(id)}
                disabled={stage !== 'IDLE' && stage !== 'DECIDED'}
                aria-pressed={selectedScenario === id}
                className={`p-3 rounded-sm border text-left transition-all font-mono disabled:opacity-50 cursor-pointer ${
                  id === 'DIRECTION_VIOLATION' ? 'sm:col-span-2 lg:col-span-2' : ''
                } ${
                  selectedScenario === id
                    ? benign
                      ? 'bg-trace/15 border-trace text-paper shadow-md'
                      : 'bg-amber/20 border-amber text-paper shadow-md'
                    : 'bg-ink-950 border-ink-600/70 text-paper-dim hover:border-amber/60 hover:text-paper'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`font-semibold text-xs flex items-center gap-1.5 ${benign ? 'text-trace' : 'text-amber'}`}
                  >
                    <Icon size={10} /> {label}
                  </span>
                  <span
                    className={`text-[9px] px-1 py-0.5 rounded-xs shrink-0 ${
                      benign ? 'bg-trace/20 text-trace' : 'bg-amber/20 text-amber'
                    }`}
                  >
                    {badge}
                  </span>
                </div>
                <div className="text-[10px] text-paper-muted leading-tight">{note}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
