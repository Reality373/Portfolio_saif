'use client';

import { motion } from 'framer-motion';
import {
  FaMicrochip,
  FaShieldAlt,
  FaRobot,
  FaMobileAlt,
  FaBrain,
  FaLaptopCode,
} from 'react-icons/fa';
import { staggerContainer, fadeInUp } from '@/lib/animations';
import { SKILLS, SkillCategory } from '@/lib/constants';
import ChapterBand from './scene/ChapterBand';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  'Embedded Firmware & Hardware': FaMicrochip,
  'Automotive & Embedded Security': FaShieldAlt,
  'Robotics, Autonomous & Controls': FaRobot,
  'Android & Mobile Engineering': FaMobileAlt,
  'AI & Edge Intelligence': FaBrain,
  'Full-Stack, Cloud & Web3': FaLaptopCode,
};

function SkillCard({ group, index }: { group: SkillCategory; index: number }) {
  const Icon = CATEGORY_ICONS[group.category] || FaMicrochip;
  return (
    <motion.div
      variants={fadeInUp}
      className="studio-skill-card group"
    >

      {/* Top Bar: Icon + Category + Badge */}
      <div className="relative z-10">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-ink-800/90 border border-ink-600 flex items-center justify-center text-amber group-hover:text-trace group-hover:border-amber/50 transition-colors shadow-inner">
              <Icon size={18} />
            </div>
            <div>
              <span className="font-mono text-[10px] text-paper-dim uppercase tracking-wider block">
                Pillar 0{index + 1}
              </span>
              <h3 className="font-display font-semibold text-base sm:text-lg text-paper group-hover:text-amber transition-colors">
                {group.category}
              </h3>
            </div>
          </div>

          <span className="font-mono text-[10px] px-2 py-0.5 rounded-sm bg-ink-950 border border-ink-600 text-trace font-medium whitespace-nowrap shadow-sm">
            {group.badge}
          </span>
        </div>

        {/* Subtitle context */}
        <p className="text-paper-muted text-xs sm:text-sm leading-relaxed mb-6 font-sans">
          {group.subtitle}
        </p>
      </div>

      {/* Skill Chips Matrix */}
      <div className="relative z-10 flex flex-wrap gap-2 pt-2 border-t border-ink-600/50">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="text-xs font-mono px-2.5 py-1 border border-ink-600/70 bg-ink-950/60 text-paper-muted rounded-sm hover:border-amber hover:text-paper hover:bg-ink-950 transition-all duration-150 cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-ink-950 relative">
      <ChapterBand
        art="stars"
        chapter="Chapter III · The Star Chart"
        title={<>From interface<br />to <span className="studio-serif">silicon.</span></>}
        lede="Six disciplines. One connected way of thinking."
      />
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Perfectly Balanced 6-Card Bento Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILLS.map((group, index) => (
            <SkillCard key={group.category} group={group} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
