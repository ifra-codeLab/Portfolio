import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X, Download } from 'lucide-react';
import { CV_FILE_PATH, NAV_ITEMS, PROFILE, type PageId } from '../data/cvData';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Header({
  activePage,
  onNavigate,
  isDark,
  onToggleTheme,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--surface-canvas)]/95 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="focus-ring font-display cursor-pointer whitespace-nowrap shrink-0 rounded text-xl font-semibold tracking-tight text-[#351E28] transition-colors hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:text-[#DF8E9C]"
        >
          {PROFILE.shortMark}
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`focus-ring relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#7B2634] dark:text-[#F2ECE4]'
                    : 'text-[#5E4449] hover:text-[#351E28] dark:text-[#CEBAA9] dark:hover:text-[#F2ECE4]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#7B2634] dark:bg-[#DF8E9C]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + primary action */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="focus-ring flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-taupe)] bg-[var(--surface-card)] text-[#351E28] transition-colors hover:border-[#7B2634] hover:text-[#7B2634] dark:text-[#F2ECE4] dark:hover:border-[#DF8E9C] dark:hover:text-[#DF8E9C]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={CV_FILE_PATH}
            download="Ifra_Waqar_CV.pdf"
            className="btn focus-ring hidden h-10 min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border-none bg-[#7B2634] px-4 text-sm font-medium text-[#F2ECE4] shadow-none transition-colors hover:bg-[#5F1C27] sm:inline-flex dark:bg-[#9E3547] dark:hover:bg-[#B24256]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="focus-ring flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-taupe)] bg-[var(--surface-card)] text-[#351E28] md:hidden dark:text-[#F2ECE4]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[var(--border-hairline)] bg-[var(--surface-card)] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-6xl flex-col px-4 py-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectPage(item.id)}
                    className={`focus-ring flex min-h-11 w-full cursor-pointer items-center justify-between border-b border-[var(--border-hairline)] px-2 text-left text-base font-medium transition-colors last:border-b-0 ${
                      isActive
                        ? 'text-[#7B2634] dark:text-[#DF8E9C]'
                        : 'text-[#351E28] dark:text-[#F2ECE4]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-xs font-medium text-[#7B2634] dark:text-[#DF8E9C]">
                        Active
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="pt-3 sm:hidden">
                <a
                  href={CV_FILE_PATH}
                  download="Ifra_Waqar_CV.pdf"
                  className="btn focus-ring inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border-none bg-[#7B2634] px-4 text-sm font-medium text-[#F2ECE4] shadow-none hover:bg-[#5F1C27] dark:bg-[#9E3547] dark:hover:bg-[#B24256]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
