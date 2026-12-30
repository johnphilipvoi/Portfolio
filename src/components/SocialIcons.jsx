import { MdMailOutline } from 'react-icons/md';
import { personal, socialLinks } from '../data/data';

// GitHub, LinkedIn and email as icon links, shared by the hero and the footer.
export default function SocialIcons({ className = '' }) {
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="icon-button"><Icon aria-hidden="true" size={20} /></a></li>
      ))}
      <li><a href={`mailto:${personal.email}`} aria-label="Email" title="Email" className="icon-button"><MdMailOutline aria-hidden="true" size={22} /></a></li>
    </ul>
  );
}
