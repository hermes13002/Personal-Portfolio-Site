import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Terminal } from 'lucide-react';

interface HeroSectionProps {
  onNextSection: () => void;
  onNavigate: (path: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onNextSection, onNavigate }) => {
  return (
    <div className="h-full w-full flex items-center justify-center px-4 sm:px-6 py-8">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Copy & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-surface dark:bg-cardDark border-2 border-ink dark:border-paper/80 shadow-brutal-sm dark:shadow-brutal-dark-sm font-mono text-xs font-semibold"
          >
            <Terminal size={14} className="text-acid-deep dark:text-acid" />
            <span>01 // AYOIGBALA SOARES</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-ink dark:text-paper"
          >
            I build{' '}
            <span className="inline-block bg-acid text-ink px-2.5 py-0.5 border-2 border-ink shadow-brutal-sm -rotate-1">
              fast mobile apps
            </span>
            , smart AI tools &amp; backends that don&apos;t break.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="text-base sm:text-lg text-ink/80 dark:text-paper/80 max-w-2xl leading-relaxed"
          >
            Software Engineer turning complex ideas into{' '}
            <span className="font-semibold text-ink dark:text-paper underline decoration-acid decoration-2 underline-offset-4">
              Flutter apps
            </span>
            ,{' '}
            <span className="font-semibold text-ink dark:text-paper underline decoration-acid decoration-2 underline-offset-4">
              Python / ML pipelines
            </span>
            , and{' '}
            <span className="font-semibold text-ink dark:text-paper underline decoration-acid decoration-2 underline-offset-4">
              reliable APIs
            </span>{' '}
            — built clean enough for engineers, clear enough for anyone.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <button
              onClick={onNextSection}
              className="nb-btn-primary px-5 py-3 text-sm sm:text-base group"
            >
              See What I&apos;ve Built
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>

            <button
              onClick={() => onNavigate('/projects')}
              className="nb-btn-secondary px-5 py-3 text-sm sm:text-base"
            >
              All Projects
            </button>

            <a
              href="https://github.com/hermes13002"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="nb-btn-secondary p-3"
            >
              <Github size={20} />
            </a>

            <a
              href="https://linkedin.com/in/ayoigbala-soares-60b282218"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="nb-btn-secondary p-3"
            >
              <Linkedin size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right: Rolling-in Profile Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, x: 90, rotate: 160, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 120,
              damping: 14,
              delay: 0.2,
            }}
            whileHover={{ rotate: -2, y: -4 }}
            className="nb-card p-4 sm:p-5 w-64 sm:w-72 md:w-80 relative group"
          >
            {/* Top window bar */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-ink dark:border-paper/70 font-mono text-xs">
              <span className="font-bold flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-acid border border-ink inline-block" />
                profile.png
              </span>
              <span className="text-ink/50 dark:text-paper/50">4:5</span>
            </div>

            <div className="aspect-[4/5] w-full bg-paper dark:bg-coal bg-dot-grid border-2 border-ink dark:border-paper/80 relative overflow-hidden flex items-end justify-center pt-3">
              <img
                src="/profile.png"
                alt="Ayoigbala Soares"
                className="w-full h-full object-contain object-bottom relative z-10 select-none dark:drop-shadow-[0_0_20px_rgba(74,222,128,0.28)]"
              />
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-xs">
              <span className="px-2 py-0.5 bg-acid text-ink font-bold border border-ink">
                LAGOS, NG
              </span>
              <span className="text-ink/70 dark:text-paper/70">
                Flutter • AI/ML • APIs
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
