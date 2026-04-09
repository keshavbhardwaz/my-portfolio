import "./ResumeView.css";

export default function ResumeView({ resume }) {
  const {
    title, subtitle, tagline, accentColor,
    contact, summary, skills, experience,
    education, certifications, achievements,
    transitionHighlight
  } = resume;

  return (
    <div className="resume-wrapper" style={{ "--accent": accentColor }}>
      {/* Hero */}
      <section className="hero">
        <div className="hero-tag">{subtitle}</div>
        <h1 className="hero-name">Keshav Bhardwaj</h1>
        <h2 className="hero-role">{title}</h2>
        <p className="hero-tagline">{tagline}</p>
        <div className="contact-bar">
          <a href={`tel:${contact.phone}`} className="contact-item">
            <span className="contact-icon">📞</span>{contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="contact-item">
            <span className="contact-icon">✉</span>{contact.email}
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="contact-item">
            <span className="contact-icon">🔗</span>LinkedIn
          </a>
          <span className="contact-item">
            <span className="contact-icon">📍</span>{contact.location}
          </span>
        </div>
      </section>

      <div className="resume-body">
        {/* Left column */}
        <aside className="resume-sidebar">
          {/* Summary */}
          <section className="card">
            <h3 className="card-title">About</h3>
            <p className="summary-text">{summary}</p>
          </section>

          {/* Skills */}
          <section className="card">
            <h3 className="card-title">Skills</h3>
            <div className="skills-grid">
              {skills.map((group, i) => (
                <div key={i} className="skill-group">
                  <div className="skill-category">{group.category}</div>
                  <div className="skill-tags">
                    {group.items.map((item, j) => (
                      <span key={j} className="skill-tag">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="card">
            <h3 className="card-title">Education</h3>
            <div className="edu-block">
              <div className="edu-degree">{education.degree}</div>
              <div className="edu-inst">{education.institution}</div>
              <div className="edu-period">{education.period}</div>
            </div>
          </section>

          {/* Certifications */}
          <section className="card">
            <h3 className="card-title">Certifications</h3>
            <ul className="cert-list">
              {certifications.map((cert, i) => (
                <li key={i} className="cert-item">
                  {cert.link ? (
                    <a href={cert.link} target="_blank" rel="noreferrer" className="cert-link">
                      {cert.name} ↗
                    </a>
                  ) : (
                    <span>{cert.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* Achievements */}
          <section className="card">
            <h3 className="card-title">Achievements</h3>
            <ul className="achieve-list">
              {achievements.map((a, i) => (
                <li key={i} className="achieve-item">
                  <span className="achieve-dot" />
                  {a}
                </li>
              ))}
            </ul>
          </section>
        </aside>

        {/* Right column */}
        <div className="resume-main">
          {/* Transition highlight — only for devopsCareer */}
          {transitionHighlight && (
            <section className="card highlight-card">
              <h3 className="card-title">{transitionHighlight.title}</h3>
              <ul className="highlight-list">
                {transitionHighlight.points.map((p, i) => (
                  <li key={i} className="highlight-item">
                    <span className="highlight-num">{String(i + 1).padStart(2, "0")}</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Experience */}
          <section className="card">
            <h3 className="card-title">Experience</h3>
            <div className="exp-list">
              {experience.map((job, i) => (
                <div key={i} className={`exp-item ${job.isHighlight ? "exp-highlight" : ""}`}>
                  <div className="exp-header">
                    <div className="exp-title-block">
                      <span className="exp-role">{job.title}</span>
                      <span className="exp-company">{job.company}</span>
                    </div>
                    <div className="exp-meta">
                      <span className="exp-period">{job.period}</span>
                      <span className="exp-duration">{job.duration}</span>
                    </div>
                  </div>
                  <ul className="exp-bullets">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="exp-bullet">{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
