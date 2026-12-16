import React from "react";
import { portfolioData as pd } from "../../data/portfolioData";

export default function AboutSection() {
  const { education } = pd;

  const atAGlance = [
    { label: "Current Role", value: "Software Engineer at AppZoy" },
    { label: "Domain", value: "Medical imaging software & healthcare integrations" },
    {
      label: "Education",
      value: `${education.degree}, ${education.shortName} (${education.period})`,
    },
    {
      label: "Academic Record",
      value: `${education.cpi} CPI · Institute Gold Medal & Chairman's Gold Medal`,
    },
    {
      label: "Interests",
      value: "Backend engineering, full-stack development, system design, distributed systems, practical AI",
    },
  ];

  return (
    <section id="about" className="pf-section pf-section-border">
      <div className="pf-container">
        <div className="pf-section-header">
          <span className="pf-section-num">01</span>
          <h2 className="pf-section-title">About</h2>
        </div>

        <div className="pf-about-grid">
          <div className="pf-about-prose">
            <p>
              I am a Software Engineer at AppZoy, where I work on medical imaging software used in healthcare environments.
            </p>
            <p>
              My work covers building and improving backend services, DICOM processing workflows, healthcare system integrations, and product features across the stack.
            </p>
            <p>
              Before joining AppZoy, I studied Computer Science and Engineering at NIT Manipur, graduating with a 9.43 CPI and receiving both the Institute Gold Medal and the Chairman&apos;s Gold Medal. I also worked at Devtron Inc. on Go CLI tooling and Kubernetes event-driven automation.
            </p>
            <p>
              I am particularly interested in backend engineering, full-stack development, system design, distributed systems, and practical applications of AI.
            </p>
          </div>

          <div className="pf-spec-panel" aria-label="Background summary">
            <div className="pf-spec-head">SUMMARY</div>
            <dl className="pf-spec-list">
              {atAGlance.map((item) => (
                <div key={item.label} className="pf-spec-row">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
