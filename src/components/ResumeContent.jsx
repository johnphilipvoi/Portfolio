import { personal, projects, resume } from '../data/data';

// Bare domain for the project line, e.g. vitalisapp-fitness.vercel.app
function displayUrl(url) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

// Splits "Label: rest" so the lead-in can be emphasised, as on the printed résumé.
function withLead(text) {
  const at = text.indexOf(':');
  if (at < 0) return text;
  return (
    <>
      <strong>{text.slice(0, at)}:</strong>
      {text.slice(at + 1)}
    </>
  );
}

// Shared résumé markup for the standalone /resume.html page and the generated PDF.
export default function ResumeContent() {
  const projectItems = resume.projectIds
    .map((id) => projects.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <>
      <header className="resume-header">
        <div className="resume-identity">
          <h1>{personal.name}</h1>
          <p className="headline">{resume.headline}</p>
          <p className="contact">
            {personal.phone && (
              <a href={personal.phoneHref ? `tel:${personal.phoneHref}` : undefined}>{personal.phone}</a>
            )}
            <span aria-hidden="true">|</span>
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
            {personal.location && <span aria-hidden="true">|</span>}
            {personal.location && <span>{personal.location}</span>}
          </p>
        </div>
        <img className="resume-photo" src={personal.portrait} alt="" width="98" height="98" />
      </header>

      <section className="resume-section">
        <h2>Summary</h2>
        <p className="summary">{resume.summary}</p>
      </section>

      <section className="resume-section">
        <h2>Technical Skills</h2>
        <ul className="skill-list">
          {resume.skillGroups.map(({ title, skills }) => (
            <li key={title}>
              <strong>{title}:</strong> {skills.join(', ')}
            </li>
          ))}
        </ul>
      </section>

      {resume.experience.length > 0 && (
        <section className="resume-section">
          <h2>Experience</h2>
          {resume.experience.map((item, i) => (
            <article key={`${item.title}-${i}`}>
              <div className="entry-head">
                <h3>{item.title} — {item.organization}</h3>
                {item.dates && <span className="entry-meta">{item.dates}</span>}
              </div>
              {item.location && <p className="detail">{item.location}</p>}
              <ul>{item.bullets.map((bullet) => <li key={bullet}>{withLead(bullet)}</li>)}</ul>
            </article>
          ))}
        </section>
      )}

      {projectItems.length > 0 && (
        <section className="resume-section">
          <h2>{projectItems.length === 1 ? 'Academic Project' : 'Selected Projects'}</h2>
          {projectItems.map((project) => (
            <article key={project.id}>
              <div className="entry-head">
                <h3>{project.resumeTitle || project.title}</h3>
                {project.resumeDates && <span className="entry-meta">{project.resumeDates}</span>}
              </div>
              <p className="detail">
                <strong>{project.resumeLabel || 'Frontend Developer'}</strong>
                {project.demo ? `: ${displayUrl(project.demo)}` : ''}
              </p>
              <ul>
                {(resume.projectBullets[project.id] || project.features).map((bullet) => (
                  <li key={bullet}>{withLead(bullet)}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      )}

      {resume.education.length > 0 && (
        <section className="resume-section">
          <h2>Educational Background</h2>
          {resume.education.map((item, i) => (
            <article key={`${item.qualification}-${i}`}>
              <div className="entry-head">
                <h3 className="edu-qualification">{item.qualification}</h3>
                {item.dates && <span className="entry-meta">{item.dates}</span>}
              </div>
              <p className="edu-institution">{item.institution}</p>
              {item.address && <p className="detail">{item.address}</p>}
            </article>
          ))}
        </section>
      )}
    </>
  );
}
