
import Link from "next/link";
import "./insights.css";
import LegacyPageShell from "../../components/layout/LegacyPageShell";
import JsonLd from "../../components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "Insights",
  description:
    "Explore VeVuild perspectives on AI engineering, intelligent automation, software development, and the ideas shaping connected technology.",
  path: "/insights",
});

const articles = [
  {
    id: "draft-ai-automation-readiness",
    category: "AI & AUTOMATION",
    number: "01",
    title: "Preparing Enterprise Workflows for Reliable AI Automation",
    summary:
      "Explore how dependable AI workflows come together through structured processes, human oversight, thoughtful integrations, evaluation, and operational reliability.",
    type: "FEATURED",
  },
  {
    id: "draft-custom-software-vs-off-the-shelf",
    category: "SOFTWARE ENGINEERING",
    number: "02",
    title: "Custom Software vs. Off-the-Shelf Tools for Scaling Businesses",
    summary:
      "Understand the differences between ready-made platforms and purpose-built software as business operations, workflows, and technology requirements evolve.",
  },
  {
    id: "draft-vevuild-company-update",
    category: "COMPANY PERSPECTIVES",
    number: "03",
    title: "Building Intelligent Systems for What's Next",
    summary:
      "Explore the thinking behind VeVuild and our approach to intelligent software, practical AI solutions, and scalable digital systems.",
  },
];

export default function InsightsPage() {
  const featured = articles[0];
  const remainingArticles = articles.slice(1);

  return (
    <LegacyPageShell className="insights-page insights-editorial logo-stage-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />
      <main id="main">

        {/* HERO */}
        <section className="insights-hero">
          <div className="insights-wrap">
            <div className="insights-eyebrow">
              <span className="insights-eyebrow-line" />
              VEVUILD JOURNAL
              <span className="insights-eyebrow-divider">/</span>
              IDEAS IN MOTION
            </div>

            <h1>
              Thinking beyond
              <br />
              <span>the technology.</span>
            </h1>

            <div className="insights-hero-bottom">
              <p>
                Perspectives on intelligent systems, modern engineering,
                and the ideas shaping what comes next.
              </p>

              <div className="insights-hero-index">
                <span>INDEPENDENT THINKING</span>
                <strong>01 — 03</strong>
              </div>
            </div>

            <div className="insights-hero-rule" />
          </div>
        </section>

        {/* FEATURED ARTICLE */}
        <section
          className="insights-feature-section"
          aria-labelledby="insights-feature-heading"
        >
          <div className="insights-wrap">
            <div className="insights-section-top">
              <div>
                <p className="insights-overline">
                  THE EDITOR&apos;S PICK
                </p>

                <h2 id="insights-feature-heading">
                  Ideas worth
                  <br />
                  <span>thinking about.</span>
                </h2>
              </div>

              <p className="insights-section-note">
                A considered look at the systems, decisions, and
                engineering principles behind better technology.
              </p>
            </div>

            <article className="insights-feature-card">
              <div
                className="insights-feature-visual"
                aria-hidden="true"
              >
                <div className="insights-visual-grid" />

                <div className="insights-visual-orbit insights-orbit-one" />
                <div className="insights-visual-orbit insights-orbit-two" />

                <div className="insights-visual-core">
                  <span>V</span>
                </div>

                <span className="insights-visual-caption">
                  SYSTEMS / INTELLIGENCE / ENGINEERING
                </span>

                <span className="insights-visual-index">01</span>
              </div>

              <div className="insights-feature-content">
                <div className="insights-card-meta">
                  <span className="insights-category">
                    {featured.category}
                  </span>

                  <span className="insights-draft">
                    DRAFT PREVIEW
                  </span>
                </div>

                <h3>{featured.title}</h3>

                <p>{featured.summary}</p>

                <div className="insights-feature-footer">
                  <span>
                    EDITORIAL PREVIEW · PUBLICATION PENDING
                  </span>

                  <Link
                    href={`/insight-article?id=${featured.id}`}
                    className="insights-read-link"
                  >
                    Explore article
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ARTICLE LIBRARY */}
        <section
          className="insights-library-section"
          aria-labelledby="insights-library-heading"
        >
          <div className="insights-wrap">
            <div className="insights-library-heading">
              <div>
                <p className="insights-overline">
                  FROM OUR THINKING DESK
                </p>

                <h2 id="insights-library-heading">
                  Explore the
                  <br />
                  <span>latest perspectives.</span>
                </h2>
              </div>

              <p>
                Ideas across software, AI, automation, and the
                work of building technology that matters.
              </p>
            </div>

            <div className="insights-article-list">
              {remainingArticles.map((article) => (
                <article
                  className="insights-article-row"
                  key={article.id}
                >
                  <div className="insights-article-number">
                    {article.number}
                  </div>

                  <div className="insights-article-main">
                    <div className="insights-card-meta">
                      <span className="insights-category">
                        {article.category}
                      </span>

                      <span className="insights-draft">
                        DRAFT PREVIEW
                      </span>
                    </div>

                    <h3>{article.title}</h3>

                    <p>{article.summary}</p>
                  </div>

                  <Link
                    href={`/insight-article?id=${article.id}`}
                    className="insights-row-link"
                    aria-label={`Preview: ${article.title}`}
                  >
                    <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>

            <div className="insights-editorial-note">
              <span className="insights-note-mark">i</span>

              <p>
                These entries are editorial previews. Final article
                content and publication dates will be confirmed
                before release.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="insights-contact-section">
          <div className="insights-wrap">
            <div className="insights-contact-panel">
              <div>
                <p className="insights-overline">
                  CONTINUE THE CONVERSATION
                </p>

                <h2>
                  Have an idea
                  <br />
                  <span>worth building?</span>
                </h2>

                <p className="insights-contact-copy">
                  Let&apos;s talk about technology, engineering
                  challenges, partnerships, or a better way to
                  solve a real problem.
                </p>
              </div>

              <Link
                href="/contact"
                className="insights-contact-button"
              >
                Start a conversation
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </LegacyPageShell>
  );
}