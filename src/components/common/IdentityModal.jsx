import React, { useEffect, useRef } from "react";
import { TransitionLink } from "../../utils/routeTransition";
import { X, Mail, ExternalLink, FolderGit2, ArrowLeft } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { portfolioData as pd } from "../../data/portfolioData";
import { assetUrl } from "../../utils/assets";

export default function IdentityModal() {
  const { state, setState, openFile } = useAppContext();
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
            aria-label="Close"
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
                {education.shortName} · B.Tech CSE · {education.cpi} CPI · two gold medals
              </div>
            </div>
          </div>

          <p className="identity-intro">{profile.tagline}</p>

          <div className="identity-interests">
            <div className="identity-sublabel">Interested in</div>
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
            <span>See my projects</span>
          </button>
          <TransitionLink to="/" kind="back" className="repo-btn">
            <ArrowLeft size={14} />
            <span>Back to the portfolio</span>
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
