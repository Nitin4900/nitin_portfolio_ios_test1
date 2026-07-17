const projects = [
  {
    number: "01",
    title: "Telecom Churn",
    label: "Predictive analytics",
    metric: "92%",
    metricLabel: "classification accuracy",
    copy: "A customer-risk model that turns feature importance into focused retention actions.",
    skills: ["Python", "Scikit-learn", "Excel"],
    tone: "lime",
  },
  {
    number: "02",
    title: "Walmart Forecast",
    label: "Demand forecasting",
    metric: "18%",
    metricLabel: "lower prediction error",
    copy: "A practical forecasting workflow that surfaces inventory-planning opportunities.",
    skills: ["Random Forest", "Regression", "Excel"],
    tone: "coral",
  },
  {
    number: "03",
    title: "Operations Intelligence",
    label: "Decision systems",
    metric: "BI",
    metricLabel: "clean · model · decide",
    copy: "Reusable reporting systems for KPI monitoring, source reconciliation, and trusted decisions.",
    skills: ["Power BI", "SQL", "DAX"],
    tone: "blue",
  },
];

const experience = [
  ["Now", "Computer Programmer, AI/ML", "R2 Technologies"],
  ["2025–26", "Computer Programmer, Robotics Intern", "Technoworld Consultants"],
  ["2024", "Student Assistant", "The University of Texas at Dallas"],
  ["2022", "Data Analyst", "CMS Computers"],
];

export default function Home() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Nitin Kandula, back to top">NK</a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="contact-pill" href="mailto:nitinkandulabk@gmail.com">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="availability"><i /> Available for analytics and AI opportunities</div>
        <p className="eyebrow">Nitin Kandula · Atlanta, GA</p>
        <h1>Data that<br /><em>moves</em><br />decisions.</h1>
        <p className="hero-copy">I build clear analytics, useful predictions, and data systems people can trust.</p>
        <div className="hero-actions">
          <a className="primary-button" href="#work">View selected work <span>↓</span></a>
          <a className="text-link" href={`${basePath}/Nitin_Kandula_Resume.pdf`} target="_blank">Résumé ↗</a>
        </div>
        <div className="hero-stats" aria-label="Career highlights">
          <div><strong>92%</strong><span>Model accuracy</span></div>
          <div><strong>18%</strong><span>Error reduction</span></div>
          <div><strong>5K+</strong><span>Records managed</span></div>
        </div>
      </section>

      <section className="work" id="work">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Proof, not promises.</h2>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className={`project ${project.tone}`} key={project.title}>
              <div className="project-meta"><span>{project.number}</span><span>{project.label}</span></div>
              <div className="metric"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.copy}</p>
                <div className="chips">{project.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <p className="eyebrow">About me</p>
        <h2>Technical depth.<br /><em>Business clarity.</em></h2>
        <p className="about-lead">I enjoy the whole path from a raw source system to the moment a stakeholder says, “now I see it.”</p>
        <p>My work combines data validation, modeling, dashboards, and plain-language storytelling. I hold an MS in Business Analytics &amp; Artificial Intelligence from UT Dallas and bring a computer science foundation to every problem.</p>
        <div className="skills" aria-label="Core skills">
          {['Python', 'SQL', 'Power BI', 'Tableau', 'Machine Learning', 'ETL', 'DAX', 'Azure', 'AWS'].map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Built in the real world.</h2>
        </div>
        <div className="timeline">
          {experience.map(([date, role, company]) => (
            <article key={`${company}-${date}`}>
              <span>{date}</span>
              <div><h3>{role}</h3><p>{company}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="credentials">
        <p className="eyebrow">Credentials</p>
        <article><span>Microsoft</span><h3>Power BI Data Analyst Associate</h3><small>Valid through May 2027</small></article>
        <article><span>Databricks</span><h3>Data Engineer Associate</h3><small>Valid through October 2026</small></article>
      </section>

      <footer>
        <p className="eyebrow">Have a data problem worth solving?</p>
        <h2>Let&apos;s make<br />it clear.</h2>
        <a className="email" href="mailto:nitinkandulabk@gmail.com">nitinkandulabk@gmail.com <span>↗</span></a>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/nitinkandula/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/Nitin4900" target="_blank" rel="noreferrer">GitHub ↗</a>
          <span>© 2026 Nitin Kandula</span>
        </div>
      </footer>
    </main>
  );
}
