import { personal } from '../data/data';
import SocialIcons from './SocialIcons';

export default function Footer({ onOpenResume }) {
  return (
    <footer className="page-container">
      <div className="flex flex-col gap-2 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">© {new Date().getFullYear()} {personal.name}</p>
        <div className="flex flex-wrap items-center gap-x-4">
          <button type="button" onClick={onOpenResume} className="quiet-link">View résumé</button>
          <SocialIcons className="-mr-3" />
        </div>
      </div>
    </footer>
  );
}
