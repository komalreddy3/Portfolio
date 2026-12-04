import React, { useEffect, useRef } from "react";
import { X, Mail, ExternalLink, FolderGit2, Briefcase } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { portfolioData as pd } from "../../data/portfolioData";
import { assetUrl } from "../../utils/assets";

export default function IdentityModal() {
  const { state, setState, openFile, setMode } = useAppContext();
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (state.profileModalOpen) {
      closeBtnRef.current?.focus();
    }
  }, [state.profileModalOpen]);

  if (!state.profileModalOpen) return null;

  const { profile, education } = pd;
  const close = () => setState((p) => ({ ...p, profileModalOpen: false }));

  return (
    <div
      className="modal-backdrop"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-labelledby="identity-modal-title"
    >
      <div className="identity-modal" onClick={(e) => e.stopPropagation()}>
        <div className="identity-modal-bar">
          <div className="identity-cmd">
            <span className="identity-prompt">$</span>
            <code>cat /etc/developer/identity</code>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close-btn"
            onClick={close}
            aria-label="Close developer identity modal"
          >
            <X size={16} />
          </button>
        </div>

        <div className="identity-body">
          <div className="identity-header">
            <img
              src={assetUrl(profile.avatar)}
              alt={profile.name}
              className="identity-avatar"
            />
            <div className="identity-title-group">
              <h2 id="identity-modal-title" className="identity-name">
                {profile.name}
              </h2>
              <div className="identity-role">{profile.status}</div>
              <div className="identity-edu">
                {education.shortName} · B.Tech CSE ({education.cpi} CPI · Gold Medalist)
              </div>
            </div>
          </div>

          <div className="identity-manifest" aria-label="My developer manifest">
            <div><span className="im-key">NAME:</span> <span>{profile.name}</span></div>
            <div><span className="im-key">ROLE:</span> <span>{profile.role}</span></div>
            <div><span className="im-key">FOCUS:</span> <span>{profile.focusSummary}</span></div>
            <div><span className="im-key">STATUS:</span> <span>{profile.status}</span></div>
          </div>

          <p className="identity-intro">{profile.tagline}</p>

          <div className="identity-interests">
            <div className="identity-sublabel">My Technical Interests</div>
            <div className="identity-tags">
              {profile.interests.map((item) => (
                <span key={item} className="identity-tag">{item}</span>
              ))}
            </div>
          </div>

          <div className="identity-links">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="identity-link"
            >
              <span>GitHub</span>
              <ExternalLink size={12} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="identity-link"
            >
              <span>LinkedIn</span>
              <ExternalLink size={12} />
            </a>
            <a href={`mailto:${profile.email}`} className="identity-link">
              <Mail size={13} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="identity-footer">
          <button
            type="button"
            className="repo-btn primary"
            onClick={() => {
              close();
              openFile("/projects/attendance-go.md");
            }}
          >
            <FolderGit2 size={14} />
            <span>Explore My Projects</span>
          </button>
          <button
            type="button"
            className="repo-btn"
            onClick={() => {
              close();
              setMode("recruiter");
            }}
          >
            <Briefcase size={14} />
            <span>Recruiter View</span>
          </button>
        </div>
      </div>
    </div>
  );
}
