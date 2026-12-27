import React from 'react';
import { Github, Linkedin, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t-2 border-ink dark:border-paper/80 bg-surface dark:bg-cardDark py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-mono text-xs sm:text-sm text-ink/75 dark:text-paper/75">
          © {new Date().getFullYear()} <span className="font-bold text-ink dark:text-paper">Ayoigbala Soares</span> — Built in Neo-Brutalism.
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/hermes13002"
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn-secondary px-3 py-1.5 text-xs"
          >
            <Github size={15} />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/ayoigbala-soares-60b282218"
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn-secondary px-3 py-1.5 text-xs"
          >
            <Linkedin size={15} />
            LinkedIn
          </a>
          <button
            onClick={() => onNavigate('/contact')}
            className="nb-btn-primary px-3 py-1.5 text-xs"
          >
            Say Hi
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
