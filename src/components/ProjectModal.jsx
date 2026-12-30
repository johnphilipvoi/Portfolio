import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { MdClose, MdCheck } from 'react-icons/md';
import { languages, repositoryLabel } from '../data/data';
import useModal from '../hooks/useModal';

export default function ProjectModal({ project, onClose }) {
  const { dialog, initialFocus: closeButton } = useModal(onClose);
  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm">
      <motion.div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="project-title" aria-describedby="project-description" initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.25 }} className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-paper text-ink shadow-2xl border border-line">
        <div className="relative pt-16">
          <button ref={closeButton} onClick={onClose} aria-label="Close project details" className="icon-button absolute right-5 top-5 z-10"><MdClose size={22} /></button>
          <motion.img initial={{ scale: 1.08, opacity: 0.6 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} src={project.image} alt={`${project.title} interface preview`} className="h-52 w-full object-cover object-top sm:h-64" />
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-sm font-medium text-muted">{project.category}</p><h2 id="project-title" className="mt-2 text-3xl font-semibold tracking-tight">{project.title}</h2>
          <p id="project-description" className="mt-4 text-[15px] leading-7 text-muted">{project.description}</p>
          <div className="my-6 grid grid-cols-2 gap-4 rounded border border-line bg-fill p-4">
            <div><p className="text-sm text-muted">Project type</p><p className="mt-1 text-[15px] font-medium">{project.type || 'Interactive concept'}</p></div>
            <div><p className="text-sm text-muted">Environment</p><p className="mt-1 text-[15px] font-medium">{project.environment || 'Local browser prototype'}</p></div>
          </div>
          <h3 className="mb-3 mt-6 text-base font-semibold">Key features</h3><ul className="grid gap-3 sm:grid-cols-2">{project.features.map((feature, i) => <motion.li initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.35 }} key={feature} className="flex items-start gap-2 text-[15px] leading-6 text-muted"><MdCheck className="mt-1 shrink-0 " size={16} />{feature}</motion.li>)}</ul>
          <div className="my-6 flex flex-wrap gap-2">{project.technologies.map((tech) => { const Icon = languages.find((language) => language.name === tech)?.icon; return <span key={tech} className="flex items-center gap-2 rounded border border-line px-3 py-1.5 text-sm">{Icon && <Icon size={17} />}{tech}</span>; })}</div>
          <div className="flex flex-wrap gap-3"><a href={project.demo} target="_blank" rel="noopener noreferrer" className="button-primary">{project.demoLabel || 'Live demo'}</a>{project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="button-secondary"><FaGithub size={17} />{repositoryLabel}</a>}</div>
          <p className="mt-4 text-sm leading-6 text-muted">{project.note || 'Interactive sample demo. GitHub links to a technology reference repository; replace it with your own project source.'}</p>
        </div>
      </motion.div>
    </motion.div>, document.body,
  );
}
