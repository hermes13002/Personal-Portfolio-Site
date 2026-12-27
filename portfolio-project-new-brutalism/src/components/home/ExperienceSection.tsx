import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, Plus, Minus } from 'lucide-react';
import { experiences } from '../../data/experience';

const ExperienceSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="h-full w-full flex flex-col justify-center px-4 sm:px-6 py-6">
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
        >
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-acid text-ink border-2 border-ink shadow-brutal-sm inline-block mb-2">
              02 // Experience
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink dark:text-paper">
              Where I&apos;ve Shipped Code
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-ink/70 dark:text-paper/70 max-w-md">
            From Play Store POS ecosystems to AI study tools—click any card to see the details.
          </p>
        </motion.div>

        {/* Grid of Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {experiences.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className="nb-card-interactive p-4 sm:p-5 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] font-bold px-2 py-0.5 bg-paper dark:bg-coal border border-ink dark:border-paper/60 text-ink dark:text-paper">
                      {exp.period}
                    </span>
                    <Briefcase
                      size={16}
                      className="text-acid-deep dark:text-acid shrink-0 mt-0.5 group-hover:rotate-12 transition-transform"
                    />
                  </div>

                  <h3 className="font-display font-bold text-lg text-ink dark:text-paper leading-snug">
                    {exp.role}
                  </h3>
                  <p className="font-mono text-xs font-semibold text-acid-deep dark:text-acid mb-2.5">
                    @ {exp.company}
                  </p>

                  <p className="text-sm text-ink/80 dark:text-paper/80 leading-relaxed">
                    {exp.summary}
                  </p>

                  {isExpanded && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-3 pt-3 border-t-2 border-dashed border-ink/20 dark:border-paper/20 space-y-1.5 text-xs text-ink/80 dark:text-paper/80"
                    >
                      {exp.achievements.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-acid-deep dark:text-acid font-bold">›</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </div>

                {/* Card Footer: Links + Expand */}
                <div className="mt-4 pt-3 border-t border-ink/15 dark:border-paper/15 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.links?.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-bold px-2 py-0.5 bg-acid text-ink border border-ink hover:bg-acid-bright transition-colors"
                      >
                        {link.name}
                        <ExternalLink size={11} />
                      </a>
                    ))}
                  </div>

                  <button
                    onClick={() => toggleExpand(exp.id)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-bold text-ink dark:text-paper hover:text-acid-deep dark:hover:text-acid transition-colors ml-auto"
                  >
                    {isExpanded ? (
                      <>
                        Less <Minus size={13} />
                      </>
                    ) : (
                      <>
                        Details <Plus size={13} />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;
