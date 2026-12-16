import React from "react";
import { portfolioData as pd } from "../../data/portfolioData";
import { assetUrl } from "../../utils/assets";

export default function ExperienceSection() {
  const { experience } = pd;

  return (
    <section id="experience" className="pf-section pf-section-border">
      <div className="pf-container">
        <div className="pf-section-header">
          <span className="pf-section-num">02</span>
          <h2 className="pf-section-title">Experience</h2>
          <p className="pf-section-lead">
            Production systems, healthcare interoperability, and Kubernetes tooling I have worked on.
          </p>
        </div>

        <div className="pf-exp-timeline">
          {experience.map((exp) => (
            <article key={exp.id} className="pf-exp-row">
              <div className="pf-exp-meta">
                <span className="pf-exp-period">{exp.period}</span>
                <span className="pf-exp-location">{exp.location}</span>
                {exp.isCurrent && <span className="pf-exp-badge">Current</span>}
              </div>

              <div className="pf-exp-body">
                <div className="pf-exp-head">
                  {exp.logo && (
                    <div className="pf-exp-logo-wrap">
                      <img
                        src={assetUrl(exp.logo)}
                        alt={`${exp.company} logo`}
                        className="pf-exp-logo"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="pf-exp-role">{exp.role}</h3>
                    <div className="pf-exp-company">{exp.company}</div>
                  </div>
                </div>

                <p className="pf-exp-summary">{exp.summary}</p>

                {exp.contributionGroups ? (
                  <div className="pf-exp-groups">
                    {exp.contributionGroups.map((group) => (
                      <div key={group.area} className="pf-exp-group">
                        <h4 className="pf-exp-group-title">{group.area}</h4>
                        <ul className="pf-exp-list">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="pf-exp-list">
                    {exp.contributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <div className="pf-tag-row">
                  {exp.techStack.map((tech) => (
                    <span key={tech} className="pf-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
