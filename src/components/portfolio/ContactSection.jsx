import React, { useState } from "react";
import { Mail, Copy, Check, ArrowUpRight, MapPin } from "lucide-react";
import { portfolioData as pd } from "../../data/portfolioData";

export default function ContactSection() {
  const { profile } = pd;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="pf-section pf-section-border">
      <div className="pf-container">
        <div className="pf-contact-grid">
          <div>
            <div className="pf-section-header" style={{ marginBottom: "16px" }}>
              <span className="pf-section-num">05</span>
              <h2 className="pf-section-title">Contact</h2>
            </div>
            <p className="pf-contact-lead">
              If you want to talk about backend engineering, distributed systems, healthcare software, or an opportunity, email is the fastest way to reach me.
            </p>
            <div className="pf-contact-loc">
              <MapPin size={14} aria-hidden="true" />
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="pf-contact-card">
            <div className="pf-contact-email-row">
              <a href={`mailto:${profile.email}`} className="pf-contact-email">
                <Mail size={16} aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
              <button
                type="button"
                className="pf-copy-btn"
                onClick={handleCopy}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="pf-contact-links">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-contact-link"
              >
                <span>GitHub (@{profile.handle})</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-contact-link"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href={profile.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pf-contact-link"
              >
                <span>Discord ({profile.discord})</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
