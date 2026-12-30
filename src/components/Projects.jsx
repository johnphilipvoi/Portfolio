import { projects } from '../data/data';
import Reveal from './Reveal';
import Section from './Section';

export default function Projects({ onSelect }) {
  return (
    <Section id="projects" label="Projects" note="A fitness capstone, a point of sale for a school business, and a scheduler for students.">
      <div className="space-y-12">
        {projects.map((project) => (
          <Reveal key={project.id}>
            <article className="project-card group relative">
              <div className="aspect-[1.75] overflow-hidden rounded-xl border border-line bg-fill">
                <img src={project.image} alt={`${project.title} interface`} loading="lazy" decoding="async" width="1440" height="823" className="project-shot h-full w-full object-cover object-top" />
              </div>
              <div className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-1.5 max-w-[56ch] text-[15px] leading-7 text-muted">{project.summary}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{project.technologies.join(', ')}</p>
                </div>
                <div className="flex gap-x-6 sm:flex-col sm:items-end">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open live app: ${project.title}`} className="quiet-link relative z-20"><span aria-hidden="true" className="signal" />Open live app</a>
                  <span aria-hidden="true" className="quiet-link">Project details</span>
                </div>
              </div>
              {/* Covers the whole row; the live link sits on top of it. */}
              <button type="button" onClick={() => onSelect(project)} aria-label={`View ${project.title} project details`} className="project-card-link absolute inset-0 z-10 cursor-pointer rounded-xl" />
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
