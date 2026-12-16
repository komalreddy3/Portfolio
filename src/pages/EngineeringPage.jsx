import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import {
  engineeringPrinciples,
  engineeringArticles,
  plannedTopics,
  articleReaderTemplate,
} from "../data/engineeringData";
import PortfolioNav from "../components/portfolio/PortfolioNav";
import PortfolioFooter from "../components/portfolio/PortfolioFooter";

function ArticleReader({ article }) {
  return (
    <article className="pf-article-reader">
      <div className="pf-reader-container">
        <Link to="/engineering" className="pf-paper-back">
          <ArrowLeft size={14} />
          <span>All engineering notes</span>
        </Link>

        <header className="pf-reader-header">
          <div className="pf-reader-meta">
            <span>{article.publishedAt}</span>
            {article.readingTime && (
              <>
                <span aria-hidden="true">·</span>
                <span>{article.readingTime}</span>
              </>
            )}
          </div>
          <h1 className="pf-reader-title">{article.title}</h1>
          <p className="pf-reader-summary">{article.summary}</p>
          <div className="pf-tag-row">
            {article.tags.map((t) => (
              <span key={t} className="pf-paper-tag">
                {t}
              </span>
            ))}
          </div>
        </header>

        <div className="pf-reader-content">
          {article.sections.map((block, idx) => {
            if (block.type === "heading") {
              return <h2 key={idx}>{block.text}</h2>;
            }
            if (block.type === "paragraph") {
              return <p key={idx}>{block.text}</p>;
            }
            if (block.type === "callout") {
              return (
                <div key={idx} className="pf-reader-callout">
                  <strong>{block.label}:</strong> <span>{block.text}</span>
                </div>
              );
            }
            if (block.type === "code") {
              return (
                <figure key={idx} className="pf-reader-code-wrap">
                  {block.caption && (
                    <figcaption className="pf-reader-code-caption">
                      <span>{block.caption}</span>
                      {block.language && <span>{block.language}</span>}
                    </figcaption>
                  )}
                  <pre className="pf-reader-pre">
                    <code>{block.code}</code>
                  </pre>
                </figure>
              );
            }
            if (block.type === "list") {
              return (
                <ul key={idx} className="pf-reader-list">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return null;
          })}
        </div>
      </div>
    </article>
  );
}

export default function EngineeringPage() {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (slug) {
    const found =
      engineeringArticles.find((a) => a.slug === slug) ||
      (slug === articleReaderTemplate.slug ? articleReaderTemplate : null);

    return (
      <div className="pf-shell">
        <PortfolioNav />
        <main className="pf-main pf-paper-page">
          {found ? (
            <ArticleReader article={found} />
          ) : (
            <div className="pf-reader-container pf-not-found-paper">
              <h1>Note not found</h1>
              <p>This article is either still in draft or does not exist.</p>
              <Link to="/engineering" className="pf-paper-btn">
                <ArrowLeft size={14} />
                <span>Back to engineering journal</span>
              </Link>
            </div>
          )}
        </main>
        <PortfolioFooter />
      </div>
    );
  }

  const hasPublished = engineeringArticles.length > 0;

  return (
    <div className="pf-shell">
      <PortfolioNav />
      <main className="pf-main pf-paper-page">
        <div className="pf-container pf-journal-page">
          <Link to="/" className="pf-paper-back">
            <ArrowLeft size={14} />
            <span>Back to portfolio</span>
          </Link>

          <header className="pf-journal-page-header">
            <div className="pf-journal-kicker">
              <BookOpen size={14} />
              <span>ENGINEERING JOURNAL</span>
            </div>
            <h1>How I Approach Engineering</h1>
            <p>
              A place for technical write-ups covering backend architecture, system design, healthcare integrations, debugging notes, and production lessons.
            </p>
          </header>

          <section className="pf-journal-section">
            <h2 className="pf-journal-h2">Working Principles</h2>
            <div className="pf-principles-grid">
              {engineeringPrinciples.map((p) => (
                <div key={p.id} className="pf-principle-card">
                  <span className="pf-principle-num">{p.number}</span>
                  <h3 className="pf-principle-title">{p.title}</h3>
                  <p className="pf-principle-desc">{p.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="pf-journal-section">
            <h2 className="pf-journal-h2">
              {hasPublished ? "Published Articles" : "Upcoming Topics (Draft Queue)"}
            </h2>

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
                      <h3>{art.title}</h3>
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
                <div className="pf-reader-callout" style={{ marginBottom: "18px" }}>
                  <strong>Journal status:</strong>{" "}
                  <span>
                    No articles have been published yet. The topics below are planned drafts, and the publication schema is ready in{" "}
                    <code>src/data/engineeringData.js</code>.
                  </span>
                </div>
                {plannedTopics.map((topic) => (
                  <div key={topic.slug} className="pf-planned-row">
                    <div className="pf-planned-status">{topic.status}</div>
                    <div className="pf-planned-body">
                      <h3>{topic.title}</h3>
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

                <div className="pf-template-card">
                  <div>
                    <span className="pf-planned-status">Template</span>
                    <h3>{articleReaderTemplate.title}</h3>
                    <p>{articleReaderTemplate.summary}</p>
                  </div>
                  <Link
                    to={`/engineering/${articleReaderTemplate.slug}`}
                    className="pf-paper-btn"
                  >
                    <span>Preview reader layout</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
      <PortfolioFooter />
    </div>
  );
}
