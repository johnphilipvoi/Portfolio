import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { MdArrowBack, MdClose, MdDownload } from 'react-icons/md';
import { personal } from '../data/data';
import ResumeContent from './ResumeContent';
import useModal from '../hooks/useModal';
import '../resume.css';

export default function ResumeModal({ onClose }) {
  const { dialog, initialFocus: backButton } = useModal(onClose);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
    >
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 16 }}
        transition={{ duration: 0.22 }}
        className="flex h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-brand-dark"
      >
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-black/10 px-3 py-2.5 dark:border-white/10 sm:px-5 sm:py-3">
          <button ref={backButton} type="button" onClick={onClose} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-xs font-semibold transition hover:bg-ink/10 sm:px-3">
            <MdArrowBack size={20} />
            <span>Back</span>
          </button>
          <h2 id="resume-title" className="sr-only">Résumé preview</h2>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a href={personal.resumeUrl} download={personal.resumeFilename} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-3 text-xs font-semibold text-paper transition hover:opacity-80 sm:px-4">
              <MdDownload size={18} />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sr-only sm:hidden">Download résumé PDF</span>
            </a>
            <button type="button" onClick={onClose} aria-label="Close résumé preview" className="icon-button border border-black/10 dark:border-white/15">
              <MdClose size={22} />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-black/[0.05] p-3 dark:bg-black/40 sm:p-6">
          <div className="resume-sheet resume-sheet--modal">
            <ResumeContent />
          </div>
          <p className="mx-auto mt-4 max-w-[740px] text-center text-[13px] leading-5 text-muted">
            Need a copy? Use <strong className="font-semibold">Download PDF</strong>, or press <kbd className="rounded border border-black/15 bg-white px-1 py-0.5 font-sans dark:border-white/20 dark:bg-white/10">Esc</kbd> to close.
          </p>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}
