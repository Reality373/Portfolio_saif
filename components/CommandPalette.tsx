'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHUD } from './HUDProvider';
import { useTheme } from './ThemeProvider';
import { STORIES } from '@/lib/stories';
import { projects } from '@/lib/projects';
import { SITE } from '@/lib/constants';
import {
  FaSearch,
  FaBookOpen,
  FaFolder,
  FaSun,
  FaMoon,
  FaDownload,
  FaEnvelope,
  FaTerminal,
  FaTimes,
  FaSlidersH,
} from 'react-icons/fa';

interface CommandItem {
  id: string;
  category: 'Navigation' | 'Stories' | 'Projects' | 'Actions' | 'Diagnostics';
  title: string;
  subtitle?: string;
  icon: any;
  action: () => void;
}

export default function CommandPalette() {
  const { settings, toggleSettingsPanel, openRecruiterModal } = useHUD();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Global keydown listener for Cmd+K / Ctrl+K
  useEffect(() => {
    if (!settings.commandPalette) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settings.commandPalette, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const allCommands: CommandItem[] = [
    // Recruiter Match Quick Launcher
    {
      id: 'act-recruiter-match',
      category: 'Actions',
      title: '🎯 Recruiter Match & JD Fit Analyzer',
      subtitle: 'Paste any job description to evaluate technical fit, match score & evidence',
      icon: FaSearch,
      action: () => {
        setIsOpen(false);
        openRecruiterModal();
      },
    },

    // Navigation
    {
      id: 'nav-skills',
      category: 'Navigation',
      title: 'Go to 01 · Stack & Skills',
      subtitle: 'Embedded, AI/ML, Full-Stack, Security',
      icon: FaTerminal,
      action: () => {
        setIsOpen(false);
        window.location.href = '#skills';
      },
    },
    {
      id: 'nav-stories',
      category: 'Navigation',
      title: 'Go to 02 · Field Notes & War Stories',
      subtitle: 'Crisis engineering, reverse-engineering, optimization',
      icon: FaBookOpen,
      action: () => {
        setIsOpen(false);
        window.location.href = '#stories';
      },
    },
    {
      id: 'nav-demos',
      category: 'Navigation',
      title: 'Go to 03 · Interactive Demos',
      subtitle: 'AEB Autonomous Braking Simulation & CAN Bus Firewall',
      icon: FaSlidersH,
      action: () => {
        setIsOpen(false);
        window.location.href = '#demos';
      },
    },
    {
      id: 'nav-projects',
      category: 'Navigation',
      title: 'Go to 04 · Selected Projects',
      subtitle: 'Flagship builds & track record',
      icon: FaFolder,
      action: () => {
        setIsOpen(false);
        window.location.href = '#projects';
      },
    },
    {
      id: 'nav-contact',
      category: 'Navigation',
      title: 'Go to 05 · Transmission Terminal & Contact',
      subtitle: 'Direct encrypted transmission channel',
      icon: FaEnvelope,
      action: () => {
        setIsOpen(false);
        window.location.href = '#contact';
      },
    },

    // Actions
    {
      id: 'act-toggle-theme',
      category: 'Actions',
      title: `Switch Theme to ${resolvedTheme === 'dark' ? 'Light' : 'Dark'} Mode`,
      subtitle: `Current theme: ${resolvedTheme}`,
      icon: resolvedTheme === 'dark' ? FaSun : FaMoon,
      action: () => {
        toggleTheme();
        setIsOpen(false);
      },
    },
    {
      id: 'act-hud-settings',
      category: 'Actions',
      title: 'Configure HUD Interactive Feature Flags',
      subtitle: 'Toggle CAN simulator, telemetry HUD, particles, text scramble',
      icon: FaSlidersH,
      action: () => {
        setIsOpen(false);
        toggleSettingsPanel();
      },
    },
    {
      id: 'act-copy-email',
      category: 'Actions',
      title: `Copy Email: ${SITE.email}`,
      subtitle: 'Copy email address to clipboard',
      icon: FaEnvelope,
      action: () => {
        navigator.clipboard.writeText(SITE.email);
        setIsOpen(false);
      },
    },
    {
      id: 'act-resume',
      category: 'Actions',
      title: 'Download Resume (PDF)',
      subtitle: 'Download latest resume document',
      icon: FaDownload,
      action: () => {
        window.open(SITE.resumePath, '_blank');
        setIsOpen(false);
      },
    },

    // Stories shortcuts
    ...STORIES.map((s) => ({
      id: `story-${s.id}`,
      category: 'Stories' as const,
      title: s.title,
      subtitle: `${s.category} · ${s.badge}`,
      icon: FaBookOpen,
      action: () => {
        setIsOpen(false);
        window.location.href = '#stories';
      },
    })),

    // Projects shortcuts
    ...projects.map((p) => ({
      id: `project-${p.id}`,
      category: 'Projects' as const,
      title: p.title,
      subtitle: p.tagline,
      icon: FaFolder,
      action: () => {
        setIsOpen(false);
        window.location.href = '#projects';
      },
    })),
  ];

  const filteredCommands = allCommands.filter((cmd) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      cmd.title.toLowerCase().includes(q) ||
      cmd.category.toLowerCase().includes(q) ||
      (cmd.subtitle && cmd.subtitle.toLowerCase().includes(q))
    );
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    }
  };

  if (!settings.commandPalette) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-start justify-center pt-20 p-4"
          onClick={() => setIsOpen(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-xl bg-ink-900 border border-ink-600 rounded-md shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.95, y: -10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -10 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3 border-b border-ink-600 bg-ink-950/60">
              <FaSearch className="text-paper-dim mr-3 text-sm" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a command, JD search, skill, story, or project..."
                className="w-full bg-transparent text-paper placeholder:text-paper-dim/60 font-mono text-sm focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-paper-dim hover:text-paper text-xs mr-2"
                >
                  <FaTimes />
                </button>
              )}
              <kbd className="hidden sm:inline px-1.5 py-0.5 bg-ink-900 border border-ink-600 rounded text-[10px] text-paper-dim font-mono">
                ESC
              </kbd>
            </div>

            {/* Command List Results */}
            <div className="max-h-80 overflow-y-auto p-2 divide-y divide-ink-800/40 font-mono text-xs">
              {filteredCommands.length === 0 ? (
                <div className="p-6 text-center text-paper-dim">
                  No commands matching &quot;{query}&quot;
                </div>
              ) : (
                filteredCommands.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={cmd.id}
                      onClick={() => cmd.action()}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`px-3 py-2 rounded-sm cursor-pointer flex items-center justify-between transition-colors ${
                        isSelected
                          ? 'bg-amber/20 text-paper border border-amber/40 shadow-xs'
                          : 'text-paper-muted hover:bg-ink-800/50 hover:text-paper'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={isSelected ? 'text-amber' : 'text-trace'}>
                          <Icon size={13} />
                        </span>
                        <div className="min-w-0">
                          <div className="font-semibold text-paper truncate">{cmd.title}</div>
                          {cmd.subtitle && (
                            <div className="text-[10px] text-paper-dim truncate">
                              {cmd.subtitle}
                            </div>
                          )}
                        </div>
                      </div>
                      <span className="text-[9px] px-1.5 py-0.2 rounded-xs bg-ink-950 border border-ink-600/70 text-paper-dim uppercase shrink-0">
                        {cmd.category}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer helper */}
            <div className="px-4 py-2 border-t border-ink-600 bg-ink-950/80 flex items-center justify-between text-[10px] font-mono text-paper-dim">
              <span>Use ↑ ↓ to navigate, ↵ to execute</span>
              <span>Saif Shikalgar Command Console</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
