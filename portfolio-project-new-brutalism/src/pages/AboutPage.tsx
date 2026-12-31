import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Award, Mail, Briefcase } from 'lucide-react';
import { experiences } from '../data/experience';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <main className="flex-1 bg-dot-grid py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Profile Card */}
        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-4"
        >
          <div className="nb-card p-6 sticky top-24 space-y-5">
            {/* Framed profile photo */}
            <div className="aspect-[4/5] w-full bg-acid border-2 border-ink dark:border-paper/80 shadow-brutal-sm dark:shadow-brutal-dark-sm overflow-hidden flex items-end justify-center pt-3">
              <img
                src="/profile.png"
                alt="Ayoigbala Soares"
                className="w-full h-full object-contain object-bottom select-none"
              />
            </div>

            <div>
              <h1 className="font-display font-bold text-2xl text-ink dark:text-paper">
                Ayoigbala Soares
              </h1>
              <p className="font-mono text-xs font-bold text-acid-deep dark:text-acid mt-0.5">
                AI/ML &amp; Mobile Software Engineer
              </p>
            </div>

            <div className="space-y-3 text-sm pt-2 border-t-2 border-ink/15 dark:border-paper/15">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-acid-deep dark:text-acid shrink-0" />
                <span>Lagos State, Nigeria</span>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap size={16} className="text-acid-deep dark:text-acid shrink-0" />
                <span>B.Sc, Electronics &amp; Computer Eng. (LASU)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-acid-deep dark:text-acid shrink-0" />
                <span className="break-all">soaresayoigbala@gmail.com</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('/contact')}
              className="nb-btn-primary w-full py-2.5 text-sm"
            >
              Get In Touch
            </button>
          </div>
        </motion.aside>

        {/* Right Bio, Education & Experience */}
        <div className="lg:col-span-8 space-y-8">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="nb-card p-6 sm:p-8 space-y-4"
          >
            <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-acid text-ink border-2 border-ink shadow-brutal-sm inline-block">
              About Me
            </span>
            <h2 className="font-display font-bold text-3xl text-ink dark:text-paper">
              Engineering that ships—from mobile hardware to AI.
            </h2>
            <p className="text-ink/80 dark:text-paper/80 leading-relaxed">
              I&apos;m Ayoigbala Soares, a Software Engineer with a background in Electronic and Computer Engineering. I specialize in building cross-platform Flutter apps, practical AI/ML systems, and clean backend APIs.
            </p>
            <p className="text-ink/80 dark:text-paper/80 leading-relaxed">
              My work spans offline-first POS ecosystems deployed to the Google Play Store, conversational LLM study assistants, and on-device TensorFlow Lite computer vision models.
            </p>
          </motion.section>

          {/* Education & Publication */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="nb-card p-5 space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-acid-deep dark:text-acid">
                <GraduationCap size={16} />
                EDUCATION
              </div>
              <h3 className="font-display font-bold text-lg">
                B.Sc, Electronics &amp; Computer Engineering
              </h3>
              <p className="font-mono text-xs text-ink/70 dark:text-paper/70">
                Lagos State University • 2021 – 2025
              </p>
              <p className="text-sm text-ink/80 dark:text-paper/80">
                Second Class Upper Honours.
              </p>
            </div>

            <div className="nb-card p-5 space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-acid-deep dark:text-acid">
                <Award size={16} />
                PUBLICATION
              </div>
              <h3 className="font-display font-bold text-lg">
                SPE NAICE Conference Paper
              </h3>
              <p className="font-mono text-xs text-ink/70 dark:text-paper/70">
                August 2025
              </p>
              <p className="text-sm text-ink/80 dark:text-paper/80">
                CNN for Offshore &amp; Onshore Oil Spill Detection (on-device TFLite &amp; Flutter).
              </p>
            </div>
          </div>

          {/* Experience List */}
          <section className="space-y-4">
            <h3 className="font-display font-bold text-2xl text-ink dark:text-paper flex items-center gap-2">
              <Briefcase size={20} className="text-acid-deep dark:text-acid" />
              Experience Timeline
            </h3>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="nb-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h4 className="font-display font-bold text-lg">{exp.role}</h4>
                    <span className="font-mono text-xs px-2 py-0.5 bg-paper dark:bg-coal border border-ink dark:border-paper/60">
                      {exp.period}
                    </span>
                  </div>
                  <p className="font-mono text-xs font-bold text-acid-deep dark:text-acid mb-2">
                    {exp.company}
                  </p>
                  <p className="text-sm text-ink/80 dark:text-paper/80">{exp.summary}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default AboutPage;
