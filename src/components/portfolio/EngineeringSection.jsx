import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import {
  engineeringPrinciples,
  engineeringArticles,
  plannedTopics,
} from "../../data/engineeringData";

export default function EngineeringSection() {
  const hasPublished = engineeringArticles.length > 0;

  return (
    <section id="engineering" className="pf-section pf-paper-band">
      <div className="pf-container">
        <div className="pf-section-header">
          <span className="pf-section-num">04</span>
          <h2 className="pf-section-title">Engineering</h2>
          <p className="pf-section-lead">
            How I think about backend systems, service boundaries, debugging, and technical notes.
          </p>
        </div>

        {/* How I Approach Engineering */}
        <div className="pf-principles-grid">
          {engineeringPrinciples.map((p) => (
            <div key={p.id} className="pf-principle-card">
              <span className="pf-principle-num">{p.number}</span>
              <h3 className="pf-principle-title">{p.title}</h3>
              <p className="pf-principle-desc">{p.summary}</p>
            </div>
          ))}
        </div>

        {/* Engineering Journal / Publication Index */}
        <div className="pf-journal-box">
          <div className="pf-journal-head">
            <div>
              <div className="pf-journal-kicker">
                <BookOpen size={14} />
                <span>ENGINEERING JOURNAL</span>
              </div>
              <h3 className="pf-journal-title">
                {hasPublished ? "Recent Articles" : "Writing & Technical Notes"}
              </h3>
              <p className="pf-journal-sub">
                {hasPublished
                  ? "Notes on architecture, backend development, and lessons from production systems."
                  : "I am setting up this journal to publish notes on architecture, integrations, and debugging. No articles are published yet—below are topics currently in my notes queue."}
              </p>
            </div>

            <Link to="/engineering" className="pf-paper-btn">
              <span>{hasPublished ? "All articles" : "Open journal"}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {hasPublished ? (
            <div className="pf-article-list">
              {engineeringArticles.map((art) => (
                <Link
                  key={art.slug}
                  to={`/engineering/${art.slug}`}
                  className="pf-article-row"
                >
                  <div className="pf-article-date">{art.publishedAt}</div>
                  <div className="pf-article-body">
                    <h4>{art.title}</h4>
                    <p>{art.summary}</p>
                    <div className="pf-tag-row">
                      {art.tags.map((t) => (
                        <span key={t} className="pf-paper-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="pf-planned-list">
              {plannedTopics.map((topic) => (
                <div key={topic.slug} className="pf-planned-row">
                  <div className="pf-planned-status">{topic.status}</div>
                  <div className="pf-planned-body">
                    <h4>{topic.title}</h4>
                    <p>{topic.summary}</p>
                    <div className="pf-tag-row">
                      {topic.tags.map((t) => (
                        <span key={t} className="pf-paper-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              <div className="pf-journal-footer-row">
                <span>
                  Interested in how articles render? View the{" "}
                  <Link to="/engineering/reader-layout-preview" className="pf-paper-link">
                    reader layout reference →
                  </Link>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
