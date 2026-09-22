'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CarAEBSimulator from './CarAEBSimulator';
import SystemExplorer from './SystemExplorer';
import CanFirewallVisualizer from './CanFirewallVisualizer';
import { FaCarSide, FaShieldAlt, FaEye, FaEyeSlash } from 'react-icons/fa';

export default function InteractiveDemos() {
  const [activeTab, setActiveTab] = useState<'AEB' | 'FIREWALL'>('AEB');
  const [isVisible, setIsVisible] = useState(false);

  return (
    <section id="demos" className="bg-ink-950 py-24 px-6 relative border-t border-ink-600 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <p className="studio-kicker text-amber">02 / The playground</p>

            </div>

            <h2 className="studio-section-title mb-5">
              Less reading.<br /><span className="studio-serif">More tinkering.</span>
            </h2>
            <p className="text-paper-muted font-mono text-sm max-w-2xl leading-relaxed">
              Change a parameter. Watch the response. Explore autonomous braking and CAN intrusion defense through interactive simulations.
            </p>
          </div>

          {/* Toggle on/off flag */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setIsVisible(!isVisible)}
              className="font-mono text-xs px-3.5 py-1.5 rounded-sm border border-ink-600 bg-ink-900 text-paper-muted hover:text-paper hover:border-amber transition-colors flex items-center gap-2 cursor-pointer"
              aria-expanded={isVisible}
              title="Toggle interactive demo visibility"
            >
              {isVisible ? <FaEye className="text-trace" /> : <FaEyeSlash className="text-paper-dim" />}
              <span>{isVisible ? 'Close interactive demos' : 'Open interactive demos'}</span>
            </button>
          </div>
        </div>

        {isVisible ? (
          <>
            <details className="editorial-system-notes">
              <summary className="studio-text-link">Explore the project architectures</summary>
              <SystemExplorer />
            </details>
            {/* Tab Selection Navigation */}
            <div className="flex flex-wrap gap-2 mb-8 border-b border-ink-600/70 pb-4">
              <button
                type="button"
                onClick={() => setActiveTab('AEB')}
                aria-pressed={activeTab === 'AEB'}
                className={`font-mono text-xs px-4 py-2 rounded-sm transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'AEB'
                    ? 'bg-amber text-white dark:text-ink-950 font-semibold shadow-md'
                    : 'bg-ink-900 border border-ink-600 text-paper-muted hover:text-paper hover:border-paper-dim'
                }`}
              >
                <FaCarSide />
                <span>Autonomous Braking (AEB) Simulation</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('FIREWALL')}
                aria-pressed={activeTab === 'FIREWALL'}
                className={`font-mono text-xs px-4 py-2 rounded-sm transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'FIREWALL'
                    ? 'bg-trace text-ink-950 font-semibold shadow-md'
                    : 'bg-ink-900 border border-ink-600 text-paper-muted hover:text-paper hover:border-paper-dim'
                }`}
              >
                <FaShieldAlt />
                <span>CAN Bus Firewall Defender</span>
              </button>
            </div>

            {/* Active Demo Canvas */}
            <AnimatePresence mode="wait">
              {activeTab === 'AEB' && (
                <motion.div
                  key="aeb-demo"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <CarAEBSimulator />
                </motion.div>
              )}

              {activeTab === 'FIREWALL' && (
                <motion.div
                  key="firewall-demo"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <CanFirewallVisualizer />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <div className="p-8 border border-dashed border-ink-600 rounded-md text-center font-mono text-xs text-paper-dim">
            An optional hands-on companion to the case studies. Open the demos to experiment with braking parameters and CAN bus defense.
          </div>
        )}
      </div>
    </section>
  );
}
