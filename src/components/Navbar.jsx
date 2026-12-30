import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navigation } from '../data/data';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const menuButton = useRef(null);
  const navRef = useRef(null);
  useEffect(() => {
    const sections = navigation.map(({ id }) => ({ id, element: document.getElementById(id) }));
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = 'home';
      sections.forEach(({ id, element }) => {
        if (element?.getBoundingClientRect().top <= 160) current = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) current = 'contact';
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  useEffect(() => {
    const close = (e) => { if (e.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus(); } };
    const outside = (e) => { if (!navRef.current?.contains(e.target)) setOpen(false); };
    const resize = () => { if (window.innerWidth >= 768) setOpen(false); };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    window.addEventListener('resize', resize);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('pointerdown', outside); window.removeEventListener('resize', resize); };
  }, [open]);
  return (
    <header ref={navRef} className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper">
      <nav className="page-container flex h-14 items-center justify-between" aria-label="Main navigation">
        <button ref={menuButton} onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-menu" className="icon-button relative -ml-3 md:hidden">
          <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 0 : -4 }} className="absolute h-px w-5 bg-current" />
          <motion.span animate={{ rotate: open ? -45 : 0, y: open ? 0 : 4 }} className="absolute h-px w-5 bg-current" />
        </button>
        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined} className="nav-link">{item.label}</a>)}
        </div>
        <div className="-mr-3"><ThemeToggle /></div>
      </nav>
      <AnimatePresence>
        {open && <motion.div id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden md:hidden">
          <nav aria-label="Mobile navigation" className="page-container flex flex-col gap-1 py-4">
            {navigation.map((item) => <a key={item.id} onClick={() => setOpen(false)} aria-current={active === item.id ? 'location' : undefined} href={`#${item.id}`} className="py-2.5 text-2xl font-semibold tracking-tight text-muted aria-[current]:text-ink">{item.label}</a>)}
          </nav>
        </motion.div>}
      </AnimatePresence>
    </header>
  );
}
