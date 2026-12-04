import React, { useState } from "react";
import {
  Mail,
  ExternalLink,
  Terminal,
  Copy,
  Check,
  Award,
  MapPin,
  FolderGit2,
} from "lucide-react";
import { portfolioData as pd } from "../../data/portfolioData";
import { useAppContext } from "../../context/AppContext";
import { assetUrl } from "../../utils/assets";

export default function RecruiterView() {
  const { setMode, openFile } = useAppContext();
  const { profile, education, experience, projects, skillCategories } = pd;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [projFilter, setProjFilter] = useState("all");

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1600);
  };

  const filteredProjects = projects.filter((p) => {
    if (projFilter === "all") return true;
    if (projFilter === "backend") return p.category !== "Frontend";
    return p.category === "Frontend";
  });

  return (
    <div className="recruiter-view" role="region" aria-label="Recruiter Summary View">
      {/* Hero / Profile Summary */}
      <section className="rv-hero">
        <div className="rv-container">
          <div className="rv-hero-top">
            <div className="rv-identity">
              <img
                src={assetUrl(profile.avatar)}
                alt={profile.name}
                className="rv-avatar"
              />
              <div>
                <h1 className="rv-name">{profile.fullName}</h1>
                <div className="rv-role">{profile.status}</div>
                <div className="rv-location">
                  <MapPin size={13} />
                  <span>{profile.location}</span>
                  <span className="rv-dot">·</span>
                  <span>NIT Manipur ({education.cpi} CPI)</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="rv-switch-btn"
              onClick={() => setMode("workspace")}
            >
              <Terminal size={14} />
              <span>Open Workspace</span>
            </button>
          </div>

          <p className="rv-bio">{profile.tagline}</p>

          <div className="rv-links">
            <a href={`mailto:${profile.email}`} className="rv-link primary">
              <Mail size={13} />
              <span>{profile.email}</span>
            </a>
            <button type="button" className="rv-link" onClick={copyEmail}>
              {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
              <span>{copiedEmail ? "Email Copied" : "Copy Email"}</span>
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rv-link"
            >
              <span>GitHub</span>
              <ExternalLink size={12} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rv-link"
            >
              <span>LinkedIn</span>
              <ExternalLink size={12} />
            </a>
            <a
              href={profile.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rv-link"
            >
              <span>Discord ({profile.discord})</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </section>

      <div className="rv-container rv-body">
        {/* Core Focus */}
        <section className="rv-section">
          <h2 className="rv-section-title">What I Focus On</h2>
          <div className="rv-focus-grid">
            {profile.coreFocus.map((focus) => (
              <div key={focus.title} className="rv-focus-item">
                <h3>{focus.title}</h3>
                <p>{focus.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience (Reverse Chronological) */}
        <section className="rv-section">
          <h2 className="rv-section-title">Experience</h2>
          <div className="rv-experience-list">
            {experience.map((exp) => (
              <article key={exp.id} className="rv-career-item">
                <div className="rv-career-head">
                  <div className="rv-career-title-wrap">
                    {exp.logo && (
                      <img
                        src={assetUrl(exp.logo)}
                        alt={exp.company}
                        className="rv-company-logo"
                      />
                    )}
                    <div>
                      <h3 className="rv-career-role">{exp.role}</h3>
                      <div className="rv-career-company">
                        {exp.company} · <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <span className="rv-career-period">{exp.period}</span>
                </div>

                <p className="rv-career-summary">{exp.summary}</p>

                {exp.contributionGroups ? (
                  <div className="rv-contrib-groups">
                    {exp.contributionGroups.map((group) => (
                      <div key={group.area} className="rv-contrib-group">
                        <div className="rv-contrib-area">{group.area}</div>
                        <ul className="rv-contrib-list">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="rv-contrib-list">
                    {exp.contributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <div className="rv-tags">
                  {exp.techStack.map((tech) => (
                    <span key={tech} className="rv-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="rv-section">
          <div className="rv-section-head-row">
            <h2 className="rv-section-title">Projects</h2>
            <div className="rv-filter-group" role="group" aria-label="Filter projects">
              {[
                { id: "all", label: "All" },
                { id: "backend", label: "Backend & ML" },
                { id: "frontend", label: "Frontend" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`rv-filter-btn${projFilter === f.id ? " active" : ""}`}
                  onClick={() => setProjFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rv-projects-grid">
            {filteredProjects.map((p) => (
              <article key={p.id} className="rv-project-card">
                <div className="rv-proj-top">
                  <h3 className="rv-project-title">{p.title}</h3>
                  <span className="rv-project-cat">{p.category}</span>
                </div>
                <p className="rv-project-desc">{p.description}</p>
                <div className="rv-tags">
                  {p.techStack.slice(0, 6).map((t) => (
                    <span key={t} className="rv-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="rv-project-links">
                  {p.repoUrl && (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rv-project-link"
                    >
                      <span>GitHub</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rv-project-link"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="rv-project-inspect"
                    onClick={() => openFile(`/projects/${p.id}.md`)}
                  >
                    <FolderGit2 size={12} />
                    <span>Open Repo View</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="rv-section">
          <h2 className="rv-section-title">Technical Skills</h2>
          <div className="rv-skills-grid">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="rv-skill-group">
                <h3>{cat.title}</h3>
                <ul>
                  {cat.skills.map((s) => (
                    <li key={s.name}>
                      <strong>{s.name}</strong>
                      <span>{s.context}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="rv-section">
          <h2 className="rv-section-title">Education</h2>
          <div className="rv-edu-card">
            <div className="rv-edu-top">
              <div>
                <h3 className="rv-edu-degree">{education.degree}</h3>
                <div className="rv-edu-school">
                  {education.institution} · {education.location}
                </div>
              </div>
              <span className="rv-career-period">{education.period}</span>
            </div>

            <div className="rv-edu-honors">
              <span className="rv-honor-badge">CPI: {education.cpi}</span>
              {education.honors.map((h) => (
                <span key={h} className="rv-honor-badge">
                  <Award size={12} />
                  <span>{h}</span>
                </span>
              ))}
            </div>

            <p className="rv-career-summary">{education.summary}</p>

            <div className="rv-tags">
              {education.coursework.map((c) => (
                <span key={c} className="rv-tag">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="rv-section rv-contact-footer">
          <div>
            <h2
              className="rv-section-title"
              style={{ borderBottom: "none", marginBottom: "6px", paddingBottom: 0 }}
            >
              Contact
            </h2>
            <p className="rv-career-summary">
              Feel free to reach out to me by email or LinkedIn.
            </p>
          </div>
          <div className="rv-links" style={{ marginTop: 0 }}>
            <a href={`mailto:${profile.email}`} className="rv-link primary">
              <Mail size={13} />
              <span>Email Me</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rv-link"
            >
              <span>LinkedIn</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
