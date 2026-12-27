import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import ExperienceSection from '../components/home/ExperienceSection';
import ProjectsSection from '../components/home/ProjectsSection';
import SkillsSection from '../components/home/SkillsSection';
import ContactSection from '../components/home/ContactSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const SECTIONS = [
  { id: 'hero', label: '01 Intro' },
  { id: 'experience', label: '02 Experience' },
  { id: 'projects', label: '03 Work' },
  { id: 'skills', label: '04 Stack' },
  { id: 'contact', label: '05 Contact' },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
};

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 0]);
  const slideScrollRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef<number>(0);
  const touchStartX = useRef<number | null>(null);

  const goToSection = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= SECTIONS.length || nextIndex === activeIndex) return;
      setSlide([nextIndex, nextIndex > activeIndex ? 1 : -1]);
      if (slideScrollRef.current) {
        slideScrollRef.current.scrollTop = 0;
      }
    },
    [activeIndex]
  );

  // Keyboard Left / Right navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        goToSection(activeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goToSection(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, goToSection]);

  // Debounced mouse wheel navigation (respects internal scroll if slide overflows)
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 650) return;

    const container = slideScrollRef.current;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 28) return;

    if (container) {
      const atTop = container.scrollTop <= 2;
      const atBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 2;
      if (delta > 0 && !atBottom) return;
      if (delta < 0 && !atTop) return;
    }

    if (delta > 0 && activeIndex < SECTIONS.length - 1) {
      wheelLockRef.current = now;
      goToSection(activeIndex + 1);
    } else if (delta < 0 && activeIndex > 0) {
      wheelLockRef.current = now;
      goToSection(activeIndex - 1);
    }
  };

  // Touch swipe for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(diff) < 60) return;
    if (diff > 0) {
      goToSection(activeIndex + 1);
    } else {
      goToSection(activeIndex - 1);
    }
  };

  const renderSection = () => {
    switch (activeIndex) {
      case 0:
        return (
          <HeroSection
            onNextSection={() => goToSection(1)}
            onNavigate={onNavigate}
          />
        );
      case 1:
        return <ExperienceSection />;
      case 2:
        return <ProjectsSection onNavigate={onNavigate} />;
      case 3:
        return <SkillsSection />;
      case 4:
        return <ContactSection />;
      default:
        return null;
    }
  };

  return (
    <main
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex-1 h-[calc(100vh-4rem)] overflow-hidden bg-dot-grid flex flex-col"
    >
      {/* Horizontal Slide Stage */}
      <div ref={slideScrollRef} className="relative flex-1 overflow-y-auto overflow-x-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="min-h-full w-full flex items-center"
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Neubrutalist Horizontal Stepper Bar */}
      <div className="shrink-0 border-t-2 border-ink dark:border-paper/80 bg-surface/95 dark:bg-cardDark/95 backdrop-blur-sm px-4 sm:px-6 py-2.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <button
            onClick={() => goToSection(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="nb-btn-secondary px-3 py-1.5 text-xs disabled:opacity-40 disabled:pointer-events-none"
          >
            <ArrowLeft size={15} />
            <span className="hidden sm:inline">Prev</span>
          </button>

          {/* Section Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            {SECTIONS.map((sec, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={sec.id}
                  onClick={() => goToSection(idx)}
                  className={`font-mono text-xs font-bold px-2.5 py-1 border-2 transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-acid text-ink border-ink shadow-brutal-sm'
                      : 'border-transparent text-ink/65 dark:text-paper/65 hover:border-ink dark:hover:border-paper/70'
                  }`}
                >
                  <span className="hidden md:inline">{sec.label}</span>
                  <span className="md:hidden">0{idx + 1}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => goToSection(activeIndex + 1)}
            disabled={activeIndex === SECTIONS.length - 1}
            className="nb-btn-primary px-3 py-1.5 text-xs disabled:opacity-40 disabled:pointer-events-none"
          >
            <span className="hidden sm:inline">Next</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
