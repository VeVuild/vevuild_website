
import Link from "next/link";
import { notFound } from "next/navigation";
import "./insight-article.css";
import LegacyPageShell from "../../components/layout/LegacyPageShell";
import JsonLd from "../../components/seo/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "../../lib/seo";

const articles = [
  {
    id: "draft-ai-automation-readiness",
    number: "01",
    status: "Draft Preview",
    category: "AI & Automation",
    title: "Preparing Enterprise Workflows for Reliable AI Automation",
    summary:
      "A closer look at designing dependable AI workflows through structured processes, human oversight, thoughtful integrations, evaluation, and operational reliability.",
    editorialNote:
      "This article is currently being prepared. Final editorial content on reliable and structured AI workflows will be added after review and approval.",
  },
  {
    id: "draft-custom-software-vs-off-the-shelf",
    number: "02",
    status: "Draft Preview",
    category: "Software Engineering",
    title: "Custom Software vs. Off-the-Shelf Tools for Scaling Businesses",
    summary:
      "Understand the differences between ready-made platforms and purpose-built software as business operations, workflows, and technology requirements evolve.",
    editorialNote:
      "This article is currently being prepared. Final editorial content exploring custom software and existing SaaS tools will be added after review and approval.",
  },
  {
    id: "draft-vevuild-company-update",
    number: "03",
    status: "Draft Preview",
    category: "Company Perspectives",
    title: "VeVuild: Building Intelligent Systems for What's Next",
    summary:
      "An introduction to the thinking behind VeVuild and our focus on intelligent software, practical AI solutions, and scalable digital systems.",
    editorialNote:
      "This company perspective is currently being prepared. Final content and publication approval are pending.",
  },
];

function getArticle(articleId) {
  if (!articleId) return articles[0];
  return articles.find((item) => item.id === articleId) || null;
}

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const article = getArticle(params?.id);

  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested insight article could not be found.",
      path: "/insight-article",
      noIndex: true,
    });
  }

  const canonicalPath = params?.id
    ? `/insight-article?id=${encodeURIComponent(article.id)}`
    : "/insight-article";

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: canonicalPath,
    type: "article",
  });
}

export default async function InsightArticlePage({ searchParams }) {
  const params = await searchParams;
  const article = getArticle(params?.id);

  if (!article) {
    notFound();
  }

  const articleUrl = params?.id
    ? absoluteUrl(`/insight-article?id=${encodeURIComponent(article.id)}`)
    : absoluteUrl("/insight-article");

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    articleSection: article.category,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en",
  };

  return (
    <LegacyPageShell className="insight-article-page logo-stage-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          {
            name: article.title,
            path: params?.id
              ? `/insight-article?id=${encodeURIComponent(article.id)}`
              : "/insight-article",
          },
        ])}
      />
      <JsonLd data={articleJsonLd} />
      <main className="insight-article-experience" id="main">

        {/* ARTICLE HERO */}
        <section className="insight-article-hero">
          <div className="insight-article-wrap">

            <div className="insight-article-topbar">
              <Link href="/insights" className="insight-back-link">
                <span aria-hidden="true">←</span>
                Back to Insights
              </Link>

              <span className="insight-journal-label">
                VEVUILD JOURNAL
                <span>/</span>
                IDEAS IN MOTION
              </span>
            </div>

            <div className="insight-article-heading-grid">
              <div className="insight-article-heading">
                <p className="insight-article-eyebrow">
                  <span />
                  PERSPECTIVES ON TECHNOLOGY & ENGINEERING
                </p>

                <div className="insight-article-tags">
                  <span className="insight-article-category">
                    {article.category}
                  </span>

                  <span className="insight-article-status">
                    <i />
                    {article.status}
                  </span>
                </div>

                <h1>{article.title}</h1>

                <p className="insight-article-summary">
                  {article.summary}
                </p>
              </div>

              <aside className="insight-article-visual" aria-hidden="true">
                <div className="insight-article-visual-grid" />
                <div className="insight-article-orbit insight-article-orbit-one" />
                <div className="insight-article-orbit insight-article-orbit-two" />

                <div className="insight-article-visual-core">
                  <span>V</span>
                </div>

                <span className="insight-article-visual-index">
                  {article.number}
                </span>

                <span className="insight-article-visual-caption">
                  THINK / BUILD / EVOLVE
                </span>
              </aside>
            </div>

            <div className="insight-article-meta">
              <div>
                <span>PUBLICATION</span>
                <strong>Pending</strong>
              </div>

              <div>
                <span>ARTICLE STATUS</span>
                <strong>Editorial Preview</strong>
              </div>

              <div>
                <span>JOURNAL REFERENCE</span>
                <strong>VJ / {article.number}</strong>
              </div>
            </div>

          </div>
        </section>

        {/* ARTICLE CONTENT */}
        <section className="insight-article-content-section">
          <div className="insight-article-wrap insight-article-content-grid">

            <article className="insight-article-body-card">
              <div className="insight-editorial-label">
                <span />
                EDITORIAL NOTE
              </div>

              <h2>
                Good ideas deserve
                <span> thoughtful execution.</span>
              </h2>

              <p className="insight-editorial-intro">
                This perspective is part of the VeVuild Journal,
                where we explore ideas, decisions, and approaches
                shaping modern technology.
              </p>

              <div className="insight-draft-notice">
                <div className="insight-draft-notice-icon">i</div>

                <div>
                  <span>CONTENT IN PREPARATION</span>
                  <h3>This article is being developed.</h3>
                  <p>{article.editorialNote}</p>
                </div>
              </div>

              <p className="insight-article-approval-note">
                Draft article template — publish only Founder-approved content.
              </p>

              <div className="insight-article-body-footer">
                <Link href="/insights" className="insight-back-all-link">
                  <span aria-hidden="true">←</span>
                  Back to all insights
                </Link>

                <span>VEVUILD JOURNAL · {article.number}</span>
              </div>
            </article>

            <aside className="insight-article-sidebar">
              <div className="insight-sidebar-card">
                <p className="insight-sidebar-overline">
                  AT A GLANCE
                </p>

                <div className="insight-sidebar-item">
                  <span>ARTICLE</span>
                  <strong>{article.number} / 03</strong>
                </div>

                <div className="insight-sidebar-item">
                  <span>TOPIC</span>
                  <strong>{article.category}</strong>
                </div>

                <div className="insight-sidebar-item">
                  <span>PUBLICATION</span>
                  <strong>To be announced</strong>
                </div>

                <div className="insight-sidebar-item">
                  <span>STATUS</span>
                  <strong className="insight-sidebar-draft">
                    Draft Preview
                  </strong>
                </div>

                <div className="insight-sidebar-bottom">
                  <span className="insight-sidebar-mark">V.</span>
                  <p>
                    Ideas in motion.
                    <br />
                    Engineering what&apos;s next.
                  </p>
                </div>
              </div>

              <Link href="/insights" className="insight-sidebar-link">
                Explore more perspectives
                <span aria-hidden="true">↗</span>
              </Link>
            </aside>

          </div>
        </section>

        {/* NEXT STEP CTA */}
        <section className="insight-article-cta-section">
          <div className="insight-article-wrap">
            <div className="insight-article-cta">
              <div className="insight-article-cta-copy">
                <p className="insight-article-eyebrow">
                  <span />
                  NEXT STEP
                </p>

                <h2>
                  Interested in applying
                  <span> these ideas?</span>
                </h2>

                <p>
                  Talk to VeVuild about your software,
                  AI, or automation goals. Let&apos;s explore what
                  thoughtful engineering can make possible.
                </p>
              </div>

              <Link
                href="/contact"
                className="insight-article-cta-button"
              >
                Start a Conversation
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </LegacyPageShell>
  );
}