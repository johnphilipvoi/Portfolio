import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MdArrowUpward } from 'react-icons/md';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 550);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <AnimatePresence>{visible && <motion.button initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} onClick={() => { window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }); document.getElementById('main')?.focus({ preventScroll: true }); }} className="group fixed bottom-5 right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-edge bg-paper text-ink transition-colors hover:bg-ink hover:text-paper" aria-label="Back to top"><MdArrowUpward size={21} className="transition-transform duration-300 group-hover:-translate-y-0.5" /></motion.button>}</AnimatePresence>;
}
