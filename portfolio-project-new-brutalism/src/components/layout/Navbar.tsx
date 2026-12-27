import React, { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  currentPath: string;
  onNavigate: (path: string) => void;
}

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  toggleDarkMode,
  currentPath,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-paper/95 dark:bg-coal/95 backdrop-blur-sm border-b-2 border-ink dark:border-paper/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 bg-acid border-2 border-ink dark:border-paper shadow-brutal-sm flex items-center justify-center font-mono font-bold text-ink text-sm group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
            AS
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-ink dark:text-paper">
            ayoigbala<span className="text-acid-deep dark:text-acid">.dev</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`px-3.5 py-1.5 font-mono text-sm font-semibold border-2 transition-all duration-150 ${
                  isActive
                    ? 'bg-acid text-ink border-ink dark:border-paper shadow-brutal-sm'
                    : 'border-transparent text-ink/80 dark:text-paper/80 hover:border-ink dark:hover:border-paper/80 hover:bg-surface dark:hover:bg-cardDark'
                }`}
              >
                {item.name}
              </a>
            );
          })}

          <button
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ml-3 p-2 nb-btn-secondary"
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? <Sun size={18} className="text-acid" /> : <Moon size={18} />}
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 nb-btn-secondary"
          >
            {darkMode ? <Sun size={18} className="text-acid" /> : <Moon size={18} />}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="p-2 nb-btn-secondary"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t-2 border-ink dark:border-paper/80 bg-surface dark:bg-cardDark px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`block px-4 py-2.5 font-mono text-sm font-semibold border-2 ${
                  isActive
                    ? 'bg-acid text-ink border-ink shadow-brutal-sm'
                    : 'border-ink/20 dark:border-paper/20 text-ink dark:text-paper'
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Navbar;
