import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'flutter', label: 'Flutter' },
  { id: 'ai-ml', label: 'AI / ML' },
  { id: 'python', label: 'Python' },
  { id: 'web', label: 'Web' },
] as const;

const ProjectsPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <main className="flex-1 bg-dot-grid py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-acid text-ink border-2 border-ink shadow-brutal-sm inline-block mb-3">
              Archive // {projects.length} Builds
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink dark:text-paper">
              All Projects
            </h1>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`font-mono text-xs font-bold px-3.5 py-2 border-2 border-ink dark:border-paper/80 transition-all cursor-pointer ${
                  filter === cat.id
                    ? 'bg-acid text-ink shadow-brutal-sm -translate-x-0.5 -translate-y-0.5'
                    : 'bg-surface dark:bg-cardDark text-ink dark:text-paper hover:bg-acid-soft dark:hover:bg-acid/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="nb-card-interactive overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-44 border-b-2 border-ink dark:border-paper/80 overflow-hidden bg-paper dark:bg-coal">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 left-2.5 font-mono text-[11px] font-bold uppercase px-2 py-0.5 bg-acid text-ink border border-ink shadow-brutal-sm">
                    {project.category}
                  </span>
                </div>

                <div className="p-5">
                  <h2 className="font-display font-bold text-xl text-ink dark:text-paper mb-2">
                    {project.title}
                  </h2>
                  <p className="text-sm text-ink/80 dark:text-paper/80 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="nb-tag text-[11px] px-2 py-0.5">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-1">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn-secondary px-3 py-1.5 text-xs"
                    >
                      <Github size={14} />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nb-btn-primary px-3 py-1.5 text-xs"
                    >
                      <ExternalLink size={14} />
                      Live
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ProjectsPage;
