import { alerts, awards, certifications, education, experiences, interests, languages, profile, qualities, skillGroups, stats } from '../data/cvData.js';
import './dashboard.css';

function StatCard({ item }) {
  return (
    <article className="card stat-card">
      <span className="card-label">{item.label}</span>
      <strong className="card-value">{item.value}</strong>
      <span className="card-note">{item.note}</span>
    </article>
  );
}

export default function DashboardMode({ onSwitchMode }) {
  return (
    <section className="dashboard-mode">
      <div className="dashboard-shell">
        <header className="card dashboard-header">
          <div>
            <p className="eyebrow">admin dashboard</p>
            <h1>{profile.name}</h1>
            <p className="dashboard-title">{profile.title}</p>
            <p className="dashboard-subtitle">{profile.bio}</p>
          </div>
          <div className="header-actions">
            <div className="fake-search">Recherche profil, skills, projets...</div>
            <button className="switch-button pink" onClick={() => onSwitchMode('terminal')}>terminal</button>
          </div>
        </header>

        <div className="stats-grid">
          {stats.map((item) => <StatCard key={item.label} item={item} />)}
        </div>

        <div className="dashboard-grid">
          <main className="main-column">
            <section className="card">
              <div className="section-head">
                <div>
                  <p className="eyebrow">monitoring</p>
                  <h2>Alertes administrateur</h2>
                </div>
                <span className="pill">live status</span>
              </div>
              <div className="alert-list">
                {alerts.map((alert) => (
                  <article key={alert.title} className={`alert-item ${alert.type}`}>
                    <div className="alert-dot" />
                    <div>
                      <strong>{alert.title}</strong>
                      <p>{alert.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="section-head">
                <div>
                  <p className="eyebrow">capabilities</p>
                  <h2>Compétences techniques</h2>
                </div>
              </div>
              <div className="skills-grid">
                {skillGroups.map((group) => (
                  <article key={group.name} className="skill-card">
                    <div className="skill-head">
                      <strong>{group.name}</strong>
                      <span>{group.level}%</span>
                    </div>
                    <div className="progress-track"><div className="progress-fill" style={{ width: `${group.level}%` }} /></div>
                    <div className="tag-list">
                      {group.items.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="section-head">
                <div>
                  <p className="eyebrow">timeline</p>
                  <h2>Expériences</h2>
                </div>
              </div>
              <div className="timeline">
                {experiences.map((item) => (
                  <article key={item.role} className="timeline-item">
                    <div className="timeline-dot" />
                    <div className="timeline-body">
                      <div className="timeline-top">
                        <strong>{item.role}</strong>
                        <span>{item.status}</span>
                      </div>
                      <p className="muted">{item.company}</p>
                      <p className="muted">{item.period}</p>
                      <ul>
                        {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="section-head">
                <div>
                  <p className="eyebrow">awards</p>
                  <h2>Projets & distinctions</h2>
                </div>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Rang</th><th>Date</th><th>Projet</th><th>Description</th></tr>
                  </thead>
                  <tbody>
                    {awards.map((award) => (
                      <tr key={award.title}>
                        <td>{award.rank}</td>
                        <td>{award.date}</td>
                        <td>{award.title}</td>
                        <td>{award.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </main>

          <aside className="side-column">
            <section className="card profile-card">
              <div className="avatar">LJ</div>
              <h3>{profile.name}</h3>
              <p>{profile.subtitle}</p>
              <div className="meta-stack">
                <span>{profile.location}</span>
                <span>{profile.email}</span>
                <span>{profile.github}</span>
              </div>
            </section>

            <section className="card">
              <div className="section-head small"><div><p className="eyebrow">education</p><h2>Formation</h2></div></div>
              <div className="stack-list">
                {education.map((item) => (
                  <article key={item.degree} className="stack-row">
                    <strong>{item.degree}</strong>
                    <span>{item.period}</span>
                  </article>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="section-head small"><div><p className="eyebrow">languages</p><h2>Langues</h2></div></div>
              <div className="language-list">
                {languages.map((language) => (
                  <article key={language.name}>
                    <div className="lang-top"><strong>{language.name}</strong><span>{language.level}</span></div>
                    <div className="progress-track compact"><div className="progress-fill" style={{ width: `${language.percent}%` }} /></div>
                  </article>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="section-head small"><div><p className="eyebrow">certifications</p><h2>Certifications</h2></div></div>
              <div className="stack-list">
                {certifications.map((cert) => (
                  <article key={cert.name} className="stack-row vertical">
                    <strong>{cert.name}</strong>
                    <span>{cert.date}</span>
                    <p>{cert.issuer}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="section-head small"><div><p className="eyebrow">soft skills</p><h2>Qualités & intérêts</h2></div></div>
              <div className="tag-list mix">
                {qualities.map((item) => <span key={item}>{item}</span>)}
                {interests.map((item) => <span key={item} className="secondary">{item}</span>)}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </section>
  );
}
