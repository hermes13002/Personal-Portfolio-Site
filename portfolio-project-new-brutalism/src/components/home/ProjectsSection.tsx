import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { projects } from '../../data/projects';

interface ProjectsSectionProps {
  onNavigate: (path: string) => void;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onNavigate }) => {
  const featured = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="h-full w-full flex flex-col justify-center px-4 sm:px-6 py-6">
      <div className="max-w-6xl w-full mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
        >
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-acid text-ink border-2 border-ink shadow-brutal-sm inline-block mb-2">
              03 // Selected Work
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink dark:text-paper">
              Things I&apos;ve Built
            </h2>
          </div>

          <button
            onClick={() => onNavigate('/projects')}
            className="nb-btn-primary px-4 py-2 text-xs sm:text-sm self-start sm:self-auto"
          >
            All {projects.length} Projects
            <ArrowRight size={16} />
          </button>
        </motion.div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              className="nb-card-interactive overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail with hover-reveal overlay tag */}
                <div className="relative h-32 sm:h-36 border-b-2 border-ink dark:border-paper/80 overflow-hidden bg-paper dark:bg-coal">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-acid text-ink border border-ink shadow-brutal-sm">
                    {project.category}
                  </span>
                  <span className="absolute bottom-2 right-2 font-mono text-[11px] font-bold px-2 py-0.5 bg-ink text-acid border border-acid opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    Inspect →
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="font-display font-bold text-lg text-ink dark:text-paper mb-1 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink/80 dark:text-paper/80 line-clamp-2">
                    {project.shortSummary}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-1 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] font-semibold px-1.5 py-0.5 bg-paper dark:bg-coal border border-ink/50 dark:border-paper/40 text-ink dark:text-paper"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="p-1.5 border-2 border-ink dark:border-paper/80 bg-surface dark:bg-coal hover:bg-acid hover:text-ink transition-colors"
                    >
                      <Github size={14} />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} Live Demo`}
                      className="p-1.5 border-2 border-ink dark:border-paper/80 bg-acid text-ink hover:bg-acid-bright transition-colors"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsSection;
