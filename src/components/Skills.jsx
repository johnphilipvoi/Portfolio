import { supportSkills } from '../data/data';
import PatchPanel from './PatchPanel';
import Section from './Section';

export default function Skills() {
  return (
    <>
      <Section id="skills" label="What I build with" note="Each cable connects a live project to the technology behind it.">
        <PatchPanel />
      </Section>
      <Section id="support" label="What I fix" note="Hands-on IT support, from the hardware to the person using it.">
        <ul className="divide-y divide-line border-y border-line">
          {supportSkills.map(({ name, description, icon: Icon }) => (
            <li key={name} className="grid grid-cols-[20px_minmax(0,1fr)] items-baseline gap-x-4 py-3.5 sm:grid-cols-[20px_minmax(0,1fr)_minmax(0,1fr)]">
              <Icon aria-hidden="true" size={18} className="translate-y-[3px]" />
              <h3 className="text-[15px] font-medium">{name}</h3>
              <p className="col-start-2 text-sm leading-6 text-muted sm:col-start-3">{description}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
