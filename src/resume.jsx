import React from 'react';
import { createRoot } from 'react-dom/client';
import { personal } from './data/data';
import ResumeContent from './components/ResumeContent';
import './resume.css';

document.title = `${personal.name} — Resume`;
document.body.classList.add('resume-page');

function Resume() {
  return (
    <>
      <nav className="resume-controls" aria-label="Resume actions">
        <a href="/#home">← Portfolio</a>
        <div>
          <a className="resume-download" href={personal.resumeUrl} download={personal.resumeFilename}>↓ Download résumé PDF</a>
          <button onClick={() => window.print()}>Print / Save PDF</button>
        </div>
      </nav>
      <main className="resume-sheet">
        <ResumeContent />
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<Resume />);
