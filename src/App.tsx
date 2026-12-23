import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import ExperiencePage from './components/ExperiencePage';
import SkillsPage from './components/SkillsPage';
import ContactPage from './components/ContactPage';
import { NAV_ITEMS, type PageId } from './data/cvData';

const THEME_STORAGE_KEY = 'ifra-portfolio-theme';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

function parseHashPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const valid = NAV_ITEMS.some((item) => item.id === hash);
  return valid ? (hash as PageId) : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => parseHashPage());
  const [isDark, setIsDark] = useState<boolean>(() => getInitialTheme());

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'plum-dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'plum-light');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors in restricted iframes
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    if (page !== activePage) {
      setActivePage(page);
      try {
        window.history.pushState(null, '', `#${page}`);
      } catch {
        window.location.hash = page;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#7B2634] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F2ECE4]"
        >
          Skip to main content
        </a>

        <Header
          activePage={activePage}
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
              {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
              {activePage === 'experience' && <ExperiencePage />}
              {activePage === 'skills' && <SkillsPage />}
              {activePage === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
