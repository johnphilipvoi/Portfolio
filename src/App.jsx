import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  const [selected, setSelected] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const closeModal = useCallback(() => setSelected(null), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);
  return (
    <>
      <a href="#main" className="sr-only fixed left-4 top-4 z-[110] rounded-lg bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}><Hero onOpenResume={() => setResumeOpen(true)} /><Skills /><Projects onSelect={setSelected} /><Contact /></main>
      <Footer onOpenResume={() => setResumeOpen(true)} /><ScrollToTop />
      <AnimatePresence>{selected && <ProjectModal key={selected.id} project={selected} onClose={closeModal} />}</AnimatePresence>
      <AnimatePresence>{resumeOpen && <ResumeModal key="resume" onClose={closeResume} />}</AnimatePresence>
    </>
  );
}
