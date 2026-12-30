import { personal, resume } from '../data/data';
import SocialIcons from './SocialIcons';

export default function Hero({ onOpenResume }) {
  const facts = [
    resume.education.length > 0 && { label: 'Studying', value: 'BS Information Technology, 4th year' },
    { label: 'Based in', value: personal.location },
    { label: 'Phone', value: personal.phone },
  ].filter(({ value } = {}) => value);
  return (
    <section id="home" className="page-container pt-28 md:pt-36">
      <div className="grid items-end gap-12 pb-14 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="hero-enter">
          <p className="flex items-center gap-2.5 text-sm text-muted"><span aria-hidden="true" className="signal" />{personal.availability}</p>
          <div className="hero-name-wrap mt-6">
            <h1 aria-label={personal.name} className="hero-name">
              {(personal.heroNameLines || [personal.name]).map((line) => <span key={line} className="block">{line}</span>)}
            </h1>
          </div>
          <p className="mt-6 text-lg font-medium">{personal.roles.join(' and ')}</p>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-7 text-muted">{personal.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="button-primary">View my work</a>
            <button type="button" onClick={onOpenResume} className="button-secondary">View résumé</button>
            <SocialIcons className="-ml-3 w-full lg:ml-0 lg:w-auto" />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[340px]"><img src={personal.portrait} alt={personal.portraitAlt} width="759" height="1117" fetchpriority="high" className="aspect-[4/5] w-full rounded-2xl object-cover object-[center_22%]" /></div>
      </div>
      <dl className="grid divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {facts.map(({ label, value }) => (
          <div key={label} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 text-[15px] font-medium leading-6">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
