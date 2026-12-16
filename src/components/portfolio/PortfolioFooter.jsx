import React from "react";
import { Link } from "react-router-dom";
import { portfolioData as pd } from "../../data/portfolioData";

export default function PortfolioFooter() {
  const { profile } = pd;

  return (
    <footer className="pf-footer">
      <div className="pf-container pf-footer-inner">
        <div className="pf-footer-left">
          <span className="pf-footer-name">{profile.fullName}</span>
          <span className="pf-footer-note">
            Built with React and deployed on GitHub Pages.
          </span>
        </div>

        <div className="pf-footer-links">
          <Link to="/engineering">Engineering</Link>
          <Link to="/workspace">Workspace</Link>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
