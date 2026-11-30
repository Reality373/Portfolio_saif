'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaTimes,
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaExternalLinkAlt,
  FaBolt,
  FaBookOpen,
  FaDownload,
} from 'react-icons/fa';
import {
  ROLE_PRESETS,
  RolePreset,
  analyzeJobDescription,
  MatchAnalysisResult,
} from '@/lib/recruiterMatch';
import { SITE } from '@/lib/constants';

interface RecruiterMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RecruiterMatchModal({
  isOpen,
  onClose,
}: RecruiterMatchModalProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('embedded-firmware');
  const [customText, setCustomText] = useState<string>(ROLE_PRESETS[0].sampleJD);
  const [copied, setCopied] = useState(false);

  // Compute live match analysis
  const analysis: MatchAnalysisResult = useMemo(() => {
    return analyzeJobDescription(customText || ROLE_PRESETS[0].sampleJD);
  }, [customText]);

  const handleSelectPreset = (preset: RolePreset) => {
    setSelectedPresetId(preset.id);
    setCustomText(preset.sampleJD);
  };

  const handleCopyPitch = async () => {
    try {
      await navigator.clipboard.writeText(analysis.actionPitchMarkdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const emailSubject = encodeURIComponent(
    `Role Opportunity: ${analysis.primaryDomain} (Match Score: ${analysis.score}%)`
  );
  const emailBody = encodeURIComponent(
    `Hi Saif,\n\nI reviewed your portfolio (https://saifx.space) and ran our role requirements through your Recruiter Match Engine (${analysis.score}% match).\n\nWe are looking for someone with expertise in ${analysis.primaryDomain}.\n\nWould you be open for a brief intro chat?\n\nBest regards,\n[Your Name]\n[Your Company]`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
          {/* Backdrop click */}
          <div className="fixed inset-0" onClick={onClose} />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] bg-ink-950 border border-ink-600 rounded-lg shadow-2xl overflow-hidden flex flex-col my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-ink-600 bg-ink-900/90 select-none">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-sm bg-amber/20 border border-amber/40 flex items-center justify-center text-amber text-base">
                  🎯
                </div>
                <div>
                  <h3 className="font-display font-semibold text-base sm:text-lg text-paper flex items-center gap-2">
                    <span>Recruiter Match &amp; JD Fit Engine</span>
                    <span className="bg-trace/15 text-trace border border-trace/30 text-[9px] font-mono px-1.5 py-0.2 rounded-xs font-normal">
                      Verified Portfolio Intelligence
                    </span>
                  </h3>
                  <p className="text-paper-dim text-[11px] font-mono">
                    Paste your job requirements to discover exactly why Saif is your ideal engineering hire.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-paper-muted hover:text-paper hover:bg-ink-800 p-2 rounded-sm transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <FaTimes size={14} />
              </button>
            </div>

            {/* Modal Body: Scrollable Content */}
            <div className="overflow-y-auto p-4 sm:p-6 space-y-6 flex-1 text-left">
              {/* Preset Role Fast Switcher */}
              <div>
                <label className="block font-mono text-xs text-paper-dim uppercase tracking-wider mb-2 select-none">
                  ⚡ Quick Role Presets (or paste your own below):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {ROLE_PRESETS.map((preset) => {
                    const isSelected = selectedPresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`p-2.5 rounded-sm border text-left font-mono text-xs transition-all flex items-center gap-2 cursor-pointer select-none ${
                          isSelected
                            ? 'bg-amber/15 border-amber text-paper shadow-xs ring-1 ring-amber/40'
                            : 'bg-ink-900 border-ink-600 text-paper-muted hover:border-paper-dim hover:text-paper'
                        }`}
                      >
                        <span className="text-base shrink-0">{preset.icon}</span>
                        <div className="min-w-0">
                          <div className="font-semibold truncate text-[11px] sm:text-xs">
                            {preset.title}
                          </div>
                          <div className="text-[9px] text-paper-dim truncate">
                            {preset.category}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* JD Input Area */}
              <div>
                <div className="flex items-center justify-between mb-1.5 font-mono text-xs text-paper-dim select-none">
                  <span>Job Description / Key Requirements Input:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPresetId('');
                      setCustomText('');
                    }}
                    className="text-[10px] text-paper-muted hover:text-amber underline cursor-pointer"
                  >
                    Clear Input
                  </button>
                </div>
                <textarea
                  value={customText}
                  onChange={(e) => {
                    setSelectedPresetId('');
                    setCustomText(e.target.value);
                  }}
                  rows={4}
                  placeholder="Paste any Job Description or type requirements here (e.g., 'Looking for an Embedded Systems Engineer with STM32, CAN bus, FreeRTOS, and hardware bring-up experience')..."
                  className="w-full bg-ink-900 border border-ink-600 rounded-sm p-3 font-mono text-xs text-paper placeholder:text-paper-dim/60 focus:outline-none focus:border-amber transition-colors resize-y"
                />
              </div>

              {/* Real-Time Match Results Dashboard */}
              <div className="bg-ink-900 border border-ink-600 rounded-md p-4 sm:p-5 shadow-inner space-y-5">
                {/* Score & Verdict Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-ink-600/70">
                  <div className="flex items-center gap-3.5">
                    {/* Score Circle */}
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-ink-950 border-2 border-amber flex flex-col items-center justify-center shrink-0 shadow-[0_0_15px_rgba(255,107,53,0.3)]">
                      <span className="font-display font-bold text-lg sm:text-xl text-amber leading-none">
                        {analysis.score}%
                      </span>
                      <span className="font-mono text-[8px] text-paper-dim uppercase">Match</span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-green-400 bg-green-950/60 border border-green-500/40 px-2 py-0.5 rounded-xs">
                          {analysis.rating}
                        </span>
                      </div>
                      <h4 className="font-display font-semibold text-sm sm:text-base text-paper mt-1">
                        Domain: {analysis.primaryDomain}
                      </h4>
                    </div>
                  </div>

                  {/* Actions Buttons */}
                  <div className="flex flex-wrap items-center gap-2 select-none">
                    <button
                      type="button"
                      onClick={handleCopyPitch}
                      className="px-3 py-1.5 rounded-sm font-mono text-xs bg-ink-950 border border-ink-600 text-paper hover:border-amber hover:text-amber transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      {copied ? <FaCheck className="text-green-400" /> : <FaCopy />}
                      <span>{copied ? 'Pitch Copied!' : 'Copy Summary'}</span>
                    </button>

                    <a
                      href={`mailto:${SITE.email}?subject=${emailSubject}&body=${emailBody}`}
                      className="px-3 py-1.5 rounded-sm font-mono text-xs bg-amber text-ink-950 font-semibold hover:shadow-[0_0_15px_rgba(255,107,53,0.35)] transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <FaEnvelope />
                      <span>Email Saif</span>
                    </a>
                  </div>
                </div>

                {/* Executive Summary Pitch */}
                <div>
                  <h5 className="font-mono text-xs text-amber font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <FaBolt className="text-[10px]" /> Why Saif is Your Best Hire:
                  </h5>
                  <p className="font-mono text-xs text-paper-muted leading-relaxed bg-ink-950/60 p-3 rounded-sm border border-ink-600/50">
                    {analysis.summaryPitch}
                  </p>
                </div>

                {/* Key Verified Competency Badges */}
                {analysis.matchedKeywords.length > 0 && (
                  <div>
                    <h5 className="font-mono text-xs text-paper-dim uppercase tracking-wider mb-2">
                      ✓ Matched Key Competencies &amp; Verification:
                    </h5>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {analysis.matchedKeywords.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-ink-950/80 p-2.5 rounded-sm border border-ink-600/70 font-mono text-xs"
                        >
                          <div className="flex items-center justify-between text-paper font-semibold text-[11px] sm:text-xs mb-0.5">
                            <span className="flex items-center gap-1 text-trace">
                              <FaCheck size={9} /> {item.keyword}
                            </span>
                            <span className="text-[8px] text-paper-dim px-1.5 py-0.2 bg-ink-900 rounded-xs border border-ink-600/60">
                              {item.category}
                            </span>
                          </div>
                          <p className="text-paper-muted text-[10px] leading-tight">
                            {item.evidence}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Direct Proof: Relevant Projects */}
                {analysis.matchedProjects.length > 0 && (
                  <div>
                    <h5 className="font-mono text-xs text-paper-dim uppercase tracking-wider mb-2">
                      🏆 Verified Proof Projects in Portfolio:
                    </h5>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {analysis.matchedProjects.map((project) => (
                        <div
                          key={project.id}
                          className="bg-ink-950 p-3 rounded-sm border border-ink-600 font-mono text-xs flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-display font-semibold text-paper text-xs sm:text-sm">
                                {project.title}
                              </span>
                              {project.links.github && (
                                <a
                                  href={project.links.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-trace hover:text-amber text-[10px] flex items-center gap-1"
                                >
                                  <span>Code</span>
                                  <FaExternalLinkAlt size={8} />
                                </a>
                              )}
                            </div>
                            <p className="text-paper-muted text-[10px] line-clamp-2 leading-relaxed mb-2">
                              {project.tagline}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {project.technologies.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="text-[8px] bg-ink-900 border border-ink-600 text-paper-dim px-1.5 py-0.2 rounded-xs"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Direct Proof: Relevant Forensic Field Notes */}
                {analysis.matchedStories.length > 0 && (
                  <div>
                    <h5 className="font-mono text-xs text-paper-dim uppercase tracking-wider mb-2">
                      📖 Documented Field Lessons &amp; Post-Mortems:
                    </h5>
                    <div className="space-y-1.5">
                      {analysis.matchedStories.map((story) => (
                        <a
                          key={story.id}
                          href={`#stories`}
                          onClick={onClose}
                          className="block bg-ink-950/80 p-2.5 rounded-sm border border-ink-600/70 hover:border-amber transition-colors font-mono text-xs"
                        >
                          <div className="flex items-center justify-between text-[11px] font-semibold text-paper mb-0.5">
                            <span className="text-amber flex items-center gap-1.5">
                              <FaBookOpen size={9} /> {story.title}
                            </span>
                            <span className="text-[9px] text-paper-dim font-normal">
                              {story.category}
                            </span>
                          </div>
                          <p className="text-paper-muted text-[10px] line-clamp-1">
                            {story.theLesson}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3.5 border-t border-ink-600 bg-ink-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-paper-dim select-none">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span>Ready for Day-1 Impact · Immediate Execution Velocity</span>
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyPitch}
                  className="px-3 py-1.5 rounded-sm bg-ink-950 border border-ink-600 text-paper hover:border-amber hover:text-amber transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <FaCopy size={10} />
                  <span>{copied ? 'Copied' : 'Copy Pitch'}</span>
                </button>
                <a
                  href={`/resumes/Saif_Shikalgar_${analysis.suggestedResumeSlug}.pdf`}
                  download
                  className="px-3 py-1.5 rounded-sm bg-trace/15 border border-trace/40 text-trace hover:bg-trace/25 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <FaDownload size={10} />
                  <span>Tailored Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
