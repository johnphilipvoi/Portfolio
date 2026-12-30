import { useCallback, createContext, createElement, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const ThemeContext = createContext(null);

// Matching scale/counter-scale frames keep the page at its original size.
// The circular clip is static; only compositor-friendly transforms animate.
const revealFrames = Array.from({ length: 181 }, (_, index) => {
  const offset = index / 180;
  const scale = 0.001 + 0.999 * (1 - Math.cos(Math.PI * offset)) / 2;
  return { offset, scale };
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  const target = useRef(theme);
  const current = useRef(0);
  const transition = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => {
    current.current++;
    clearTimeout(timer.current);
    transition.current?.skipTransition();
    document.documentElement.style.removeProperty('view-transition-name');
    document.documentElement.classList.remove('theme-transitioning', 'theme-fading');
  }, []);

  const changeTheme = useCallback(async (next, event) => {
    const run = ++current.current;
    const root = document.documentElement;
    target.current = next;
    clearTimeout(timer.current);
    transition.current?.skipTransition();
    root.style.removeProperty('view-transition-name');
    root.classList.remove('theme-transitioning', 'theme-fading');

    const apply = () => {
      if (run !== current.current) return;
      root.classList.toggle('dark', next === 'dark');
      root.style.colorScheme = next;
      setTheme(next);
    };

    const fade = () => {
      root.classList.add('theme-fading');
      apply();
      timer.current = setTimeout(() => root.classList.remove('theme-fading'), 450);
    };

    // Use the explicitly requested circular theme effect whenever supported.
    if (!document.startViewTransition) {
      fade();
      return;
    }

    // Kunin ang coordinates ng button
    const rect = event?.currentTarget?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    root.style.setProperty('--theme-reveal-x', `${x}px`);
    root.style.setProperty('--theme-reveal-y', `${y}px`);
    root.style.setProperty('--theme-reveal-radius', `${radius + 2}px`);

    // Ambient motion is CSS-driven and pauses with this class; no animation-tree scan.
    root.classList.add('theme-transitioning');
    let active;

    try {
      active = document.startViewTransition(() => {
        if (run !== current.current) return;
        // Separate the old full-screen snapshot from the circular new snapshot.
        root.style.viewTransitionName = 'theme-reveal';
        flushSync(apply);
      });
      transition.current = active;
      await active.ready;
      if (run !== current.current) return;

      const timing = { duration: 900, easing: 'linear', fill: 'both' };
      await Promise.all([
        root.animate(
          revealFrames.map(({ offset, scale }) => ({ offset, transform: `scale(${scale})` })),
          { ...timing, pseudoElement: '::view-transition-group(theme-reveal)' },
        ).finished,
        root.animate(
          revealFrames.map(({ offset, scale }) => ({ offset, transform: `scale(${1 / scale})` })),
          { ...timing, pseudoElement: '::view-transition-image-pair(theme-reveal)' },
        ).finished,
      ]);
      await active.finished;
    } catch (err) {
      console.warn('ViewTransition fallback:', err);
      active?.skipTransition();
      if (run === current.current) {
        root.classList.remove('theme-transitioning');
        fade();
      }
    } finally {
      if (run === current.current) {
        root.classList.remove('theme-transitioning');
        transition.current = null;
        root.style.removeProperty('view-transition-name');
      }
    }
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const resolveTheme = (saved) => ['light', 'dark'].includes(saved) ? saved : media.matches ? 'dark' : 'light';

    const onSystemChange = () => {
      try {
        if (['light', 'dark'].includes(localStorage.getItem('portfolio-theme'))) return;
      } catch { /* Storage is optional. */ }
      void changeTheme(resolveTheme(null));
    };

    const onStorage = (event) => {
      if (event.key === 'portfolio-theme' || event.key === null) {
        void changeTheme(resolveTheme(event.newValue));
      }
    };

    media.addEventListener('change', onSystemChange);
    window.addEventListener('storage', onStorage);
    return () => {
      media.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
    };
  }, [changeTheme]);

  function toggleTheme(event) {
    const next = target.current === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch { /* Theme works without storage. */ }
    void changeTheme(next, event);
  }

  return createElement(ThemeContext.Provider, { value: { theme, toggleTheme } }, children);
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
