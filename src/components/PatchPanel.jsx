import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { languages, projects } from '../data/data';

// Every cable is a real project-to-technology pair from data.js.
const links = languages.flatMap((tech) => {
  const users = projects.filter((project) => project.technologies.includes(tech.name));
  return users.map((project) => ({ project, tech: tech.name }));
});
const listFormat = new Intl.ListFormat('en', { type: 'conjunction' });

export default function PatchPanel() {
  const panel = useRef(null);
  const ports = useRef({});
  const reduced = useReducedMotion();
  // Watch the panel, not the cables: a fully clipped SVG never counts as in view.
  const inView = useInView(panel, { once: true, amount: 0.3 });
  const [box, setBox] = useState({ width: 0, points: {} });
  const [picked, setPicked] = useState(null);
  const [hovered, setHovered] = useState(null);
  const active = hovered || picked;

  // Cables are drawn between measured ports, so they stay plugged in at any width.
  useLayoutEffect(() => {
    const measure = () => {
      if (!panel.current) return;
      const origin = panel.current.getBoundingClientRect();
      const points = {};
      Object.entries(ports.current).forEach(([key, node]) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        points[key] = { left: rect.left - origin.left, right: rect.right - origin.left, y: rect.top - origin.top + rect.height / 2 };
      });
      setBox({ width: origin.width, points });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(panel.current);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  const isLit = ({ project, tech }) => !active || active === project.id || active === tech;
  const itemLit = (key) => !active || active === key
    || links.some(({ project, tech }) => (project.id === key && tech === active) || (tech === key && project.id === active));
  const buttonProps = (key) => ({
    type: 'button',
    'aria-pressed': picked === key,
    onClick: () => setPicked(picked === key ? null : key),
    onPointerEnter: (event) => { if (event.pointerType === 'mouse') setHovered(key); },
    onPointerLeave: () => setHovered(null),
    style: { opacity: itemLit(key) ? 1 : 0.45 },
  });

  const activeProject = projects.find(({ id }) => id === active);
  const activeUsers = links.filter(({ tech }) => tech === active).map(({ project }) => project.title);
  let caption = 'Pick a project or a technology to trace its cables.';
  if (activeProject) caption = `${activeProject.title} runs on ${listFormat.format(activeProject.technologies)}.`;
  else if (active) caption = activeUsers.length ? `I used ${active} in ${listFormat.format(activeUsers)}.` : `${active} is also in my toolkit.`;

  return (
    <div className="rounded-2xl border border-line p-5 sm:p-7">
      <p role="status" className="mb-6 min-h-12 text-[15px] leading-6 sm:min-h-6">{caption}</p>
      <div ref={panel} className="patch-panel">
        <ul className="flex flex-col justify-around gap-6">
          {projects.map((project) => (
            <li key={project.id}>
              <button {...buttonProps(project.id)} className="patch-item flex min-h-11 w-full items-center justify-between gap-3 text-left">
                <span className="text-[15px] font-medium leading-tight sm:text-base">{project.title}</span>
                <span ref={(node) => { ports.current[project.id] = node; }} aria-hidden="true" className="patch-port" />
              </button>
            </li>
          ))}
        </ul>
        <span aria-hidden="true" />
        <ul className="flex flex-col">
          {languages.map(({ name, icon: Icon }) => (
            <li key={name}>
              <button {...buttonProps(name)} className="patch-item flex min-h-11 w-full items-center gap-3 text-left">
                <span ref={(node) => { ports.current[name] = node; }} aria-hidden="true" className="patch-port" />
                <Icon aria-hidden="true" className="hidden shrink-0 sm:block" size={17} />
                <span className="text-sm leading-tight">{name}</span>
              </button>
            </li>
          ))}
        </ul>
        {box.width > 0 && (
          <motion.svg aria-hidden="true" initial={{ clipPath: reduced ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)' }} animate={inView ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined} transition={{ duration: reduced ? 0 : 1.2, ease: [0.65, 0, 0.35, 1] }} className="pointer-events-none absolute inset-0 h-full w-full">
            {links.map((link) => {
              const { project, tech } = link;
              const from = box.points[project.id];
              const to = box.points[tech];
              if (!from || !to) return null;
              const x1 = (from.left + from.right) / 2;
              const x2 = (to.left + to.right) / 2;
              const bend = (x2 - x1) * 0.5;
              const sag = Math.min(22, bend * 0.22);
              return (
                <g key={`${project.id}-${tech}`} className="patch-cable" data-traced={Boolean(active) && isLit(link)} style={{ opacity: isLit(link) ? 1 : 0.12 }}>
                  <path d={`M${x1} ${from.y} C${x1 + bend} ${from.y + sag} ${x2 - bend} ${to.y + sag} ${x2} ${to.y}`} strokeDasharray={project.cable || undefined} />
                  <circle cx={x1} cy={from.y} r="4" />
                  <circle cx={x2} cy={to.y} r="4" />
                </g>
              );
            })}
          </motion.svg>
        )}
      </div>
    </div>
  );
}
