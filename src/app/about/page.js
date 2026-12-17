import Link from "next/link";
import "./about.css";
import LegacyPageShell from "../../components/layout/LegacyPageShell";
import JsonLd from "../../components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Discover VeVuild, our vision, mission, engineering approach, and the principles behind the intelligent software and connected systems we build.",
  path: "/about",
});

const values = [
  {
    number: "01",
    title: "Precision First",
    description:
      "We prioritize reliable architecture, clean code, and predictable performance in real production environments.",
  },
  {
    number: "02",
    title: "Transparent Partnership",
    description:
      "We believe in clear communication, realistic timelines, and shared ownership from discovery to delivery.",
  },
  {
    number: "03",
    title: "Built to Evolve",
    description:
      "We create modular systems that help businesses scale, adapt, and grow without unnecessary complexity.",
  },
  {
    number: "04",
    title: "Global Standards",
    description:
      "We build with accessibility, security, and engineering quality in mind to meet modern enterprise expectations.",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding business goals, workflows, data boundaries, and existing technology.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "We define a clear technical foundation, choosing the right tools and integrations for the problem.",
  },
  {
    number: "03",
    title: "Engineer",
    description:
      "We build, test, and refine dependable solutions designed for real-world use and long-term growth.",
  },
];

export default function AboutPage() {
  return (
    <LegacyPageShell className="about-page logo-stage-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <main className="about-page" id="main">
        {/* HERO */}
        <section className="about-hero">
          <div className="about-container">
            <p className="about-eyebrow">
              <span className="about-eyebrow-line" />
              ABOUT VEVUILD
            </p>

            <h1>
              Engineering what&apos;s next.
              <span> Building what lasts.</span>
            </h1>

            <p className="about-hero-description">
              We design intelligent software, AI-powered solutions, and
              scalable digital systems that help ambitious businesses
              move forward with confidence.
            </p>

            <div className="about-hero-meta">
              <span>INTELLIGENT ENGINEERING</span>
              <span className="about-meta-dot" />
              <span>BUILT FOR WHAT&apos;S NEXT</span>
            </div>
          </div>
        </section>

        {/* COMPANY OVERVIEW */}
        <section className="about-section about-overview">
          <div className="about-container">
            <div className="about-section-heading">
              <p className="about-eyebrow">01 / WHO WE ARE</p>
              <h2>
                Turning complexity
                <span> into clarity.</span>
              </h2>
            </div>

            <div className="about-overview-content">
              <p className="about-overview-lead">
                VeVuild is a technology company focused on
                building dependable digital systems for a rapidly evolving
                world.
              </p>

              <div className="about-body-copy">
                <p>
                  Modern organizations face growing operational complexity,
                  disconnected tools, and rapid shifts in technology. We
                  bring structure to these challenges through thoughtful
                  engineering and practical innovation.
                </p>

                <p>
                  From custom software and AI automation to cloud-ready
                  platforms, we partner with businesses to create solutions
                  that work today and remain adaptable for tomorrow.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* VISION & MISSION */}
        <section className="about-section about-purpose">
          <div className="about-container">
            <div className="about-section-heading">
              <p className="about-eyebrow">02 / OUR DIRECTION</p>
              <h2>
                Guided by purpose.
                <span> Driven by possibility.</span>
              </h2>
              <p className="about-section-intro">
                A clear vision defines where we are going. A focused mission
                shapes how we get there.
              </p>
            </div>

            <div className="about-purpose-grid">
              <article className="about-purpose-card">
                <span className="about-card-index">01</span>
                <p className="about-card-label">OUR VISION</p>
                <h3>Technology that expands human capability.</h3>
                <p>
                  To become a trusted global technology partner, recognized
                  for building intelligent and adaptable systems that help
                  ambitious organizations operate with greater clarity,
                  capability, and speed.
                </p>
              </article>

              <article className="about-purpose-card about-purpose-card-accent">
                <span className="about-card-index">02</span>
                <p className="about-card-label">OUR MISSION</p>
                <h3>Practical innovation. Enduring engineering.</h3>
                <p>
                  To engineer custom software, AI automation, and scalable
                  digital products that solve meaningful operational
                  challenges through clarity, security, and architectural
                  discipline.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* INNOVATION APPROACH */}
        <section className="about-section about-approach">
          <div className="about-container">
            <div className="about-approach-heading">
              <div className="about-section-heading">
                <p className="about-eyebrow">03 / HOW WE THINK</p>
                <h2>
                  Grounded in architecture.
                  <span> Never in hype.</span>
                </h2>
              </div>

              <p className="about-approach-summary">
                Good technology starts with the right questions, not the
                latest trend. We focus on understanding the problem before
                deciding how to solve it.
              </p>
            </div>

            <div className="about-approach-grid">
              {approach.map((step) => (
                <article className="about-approach-card" key={step.number}>
                  <span className="about-card-index">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>

            <p className="about-approach-footer">
              Modular by design. Practical by purpose. Ready to evolve.
            </p>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="about-section about-values">
          <div className="about-container">
            <div className="about-section-heading about-values-heading">
              <p className="about-eyebrow">04 / WHAT WE STAND FOR</p>
              <h2>
                Principles behind
                <span> every build.</span>
              </h2>
              <p className="about-section-intro">
                The standards that shape our decisions, our partnerships,
                and the quality of everything we deliver.
              </p>
            </div>

            <div className="about-values-grid">
              {values.map((value) => (
                <article className="about-value-card" key={value.number}>
                  <span className="about-value-number">{value.number}</span>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                  <span className="about-value-mark" aria-hidden="true">
                    ↗
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="about-cta">
          <div className="about-container">
            <div className="about-cta-content">
              <p className="about-eyebrow">05 / WHAT&apos;S NEXT</p>
              <h2>
                Have a challenge
                <span> worth solving?</span>
              </h2>
              <p>
                Let&apos;s explore how thoughtful engineering and intelligent
                technology can move your business forward.
              </p>
              <Link className="about-cta-button" href="/contact">
                Start a Conversation <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </LegacyPageShell>
  );
}