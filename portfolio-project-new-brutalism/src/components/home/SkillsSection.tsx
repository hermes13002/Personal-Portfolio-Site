import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { skillBentoGroups } from '../../data/skills';

const SkillsSection: React.FC = () => {
  const [activeNote, setActiveNote] = useState<{ skill: string; note: string } | null>(null);

  return (
    <div className="h-full w-full flex flex-col justify-center px-4 sm:px-6 py-6">
      <div className="max-w-6xl w-full mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
        >
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-acid text-ink border-2 border-ink shadow-brutal-sm inline-block mb-2">
              04 // Toolkit
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink dark:text-paper">
              What I Build With
            </h2>
          </div>

          {/* Live Micro-Note Inspector Bar */}
          <div className="nb-card px-3.5 py-2 flex items-center gap-2 font-mono text-xs min-h-[38px] max-w-md w-full sm:w-auto">
            <Sparkles size={14} className="text-acid-deep dark:text-acid shrink-0" />
            {activeNote ? (
              <span className="truncate">
                <strong className="text-acid-deep dark:text-acid">{activeNote.skill}:</strong>{' '}
                {activeNote.note}
              </span>
            ) : (
              <span className="text-ink/60 dark:text-paper/60 truncate">
                Hover or tap any skill to see how I use it
              </span>
            )}
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillBentoGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.32, delay: idx * 0.08 }}
              className={`nb-card p-5 flex flex-col justify-between transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 ${
                group.accent
                  ? 'bg-acid-soft/60 dark:bg-cardDark border-ink dark:border-acid'
                  : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-bold text-xl text-ink dark:text-paper">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-ink text-acid border border-ink">
                    {group.index}
                  </span>
                </div>

                <p className="text-sm text-ink/75 dark:text-paper/75 mb-4">
                  {group.tagline}
                </p>
              </div>

              {/* Interactive Skill Chips */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const isSelected = activeNote?.skill === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => setActiveNote({ skill: skill.name, note: skill.note })}
                      onFocus={() => setActiveNote({ skill: skill.name, note: skill.note })}
                      onClick={() => setActiveNote({ skill: skill.name, note: skill.note })}
                      className={`font-mono text-xs font-semibold px-3 py-1.5 border-2 border-ink dark:border-paper/80 transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-acid text-ink -translate-x-0.5 -translate-y-0.5 shadow-brutal-sm'
                          : 'bg-surface dark:bg-coal text-ink dark:text-paper hover:bg-acid hover:text-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-sm'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;
