'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaExternalLinkAlt } from 'react-icons/fa';
import { SITE } from '@/lib/constants';
import GitHubHoverPreview from './GitHubHoverPreview';
import ChapterBand from './scene/ChapterBand';

export default function Footer() {
  return (
    <footer id="contact" className="studio-contact">
      <ChapterBand
        art="lanterns"
        chapter="Epilogue · Start a conversation"
        title={<>Have a hard problem?<br />Let’s <span className="studio-serif">build</span> something.</>}
        lede="A role, a collaboration, or an interesting engineering question — I’d love to hear about it."
      />
      <div className="studio-shell">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="story-frame mt-10 mb-14 p-6 sm:p-8"
        >
          <motion.a
            href={`mailto:${SITE.email}`}
            whileHover={{ x: 6 }}
            className="inline-flex items-center gap-3 text-xl sm:text-2xl font-display text-trace hover:text-amber transition-colors"
          >
            {SITE.email}
            <FaExternalLinkAlt className="text-base" />
          </motion.a>
        </motion.div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-t border-ink-600 pt-8">
          <p className="text-paper-dim text-xs font-mono">
            © 2026 {SITE.name} · Curious by nature. Engineer by practice.
          </p>
          <div className="flex items-center gap-6">
            <GitHubHoverPreview placement="top">
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-paper-muted hover:text-amber transition-colors flex items-center p-1"
              >
                <FaGithub size={18} />
              </a>
            </GitHubHoverPreview>

            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-paper-muted hover:text-trace transition-colors flex items-center p-1"
            >
              <FaLinkedin size={18} />
            </a>

            <a
              href={`mailto:${SITE.email}`}
              aria-label="Email"
              className="text-paper-muted hover:text-amber transition-colors flex items-center p-1"
            >
              <FaEnvelope size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
