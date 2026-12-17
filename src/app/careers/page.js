
import Link from "next/link";
import "./careers.css";
import LegacyPageShell from "../../components/layout/LegacyPageShell";
import JsonLd from "../../components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Careers",
  description:
    "Explore career paths and internship opportunities at VeVuild. Build meaningful software, intelligent AI solutions, and connected technology.",
  path: "/careers",
});

const careerTracks = [
  {
    number: "01",
    label: "FULL-TIME OPPORTUNITIES",
    title: "Build what comes next.",
    description:
      "For engineers and technology professionals who want to take ownership, solve complex problems, and build dependable software.",
    highlights: [
      "Software and Product Engineering",
      "AI and Intelligent Systems",
      "Cloud, Automation and Architecture",
    ],
  },
  {
    number: "02",
    label: "INTERNSHIPS",
    title: "Turn potential into practice.",
    description:
      "For curious students and emerging developers ready to strengthen their skills through practical projects, collaboration, and real-world engineering challenges.",
    highlights: [
      "Hands-on Technical Learning",
      "Practical Project Experience",
      "Mentorship and Collaboration",
    ],
  },
];

const hiringSteps = [
  {
    number: "01",
    title: "Get to know you",
    description:
      "We review your application, experience, and interests to understand where your skills could contribute.",
  },
  {
    number: "02",
    title: "Start a conversation",
    description:
      "We discuss your background, how you approach challenges, and what you would like to build next.",
  },
  {
    number: "03",
    title: "Explore your approach",
    description:
      "Depending on the role, this stage may include a practical exercise or a technical discussion.",
  },
  {
    number: "04",
    title: "Move forward together",
    description:
      "We discuss expectations, share feedback, and communicate the next steps clearly.",
  },
];

const principles = [
  {
    number: "01",
    title: "Think deeply",
    description:
      "Understand the problem before reaching for a solution. Great engineering starts with asking the right questions.",
  },
  {
    number: "02",
    title: "Build responsibly",
    description:
      "Prioritize quality, security, and maintainability while keeping the needs of the people who use your work in mind.",
  },
  {
    number: "03",
    title: "Keep learning",
    description:
      "Stay curious, exchange ideas, and continuously improve your skills as technology evolves.",
  },
];

export default function CareersPage() {
  return (
    <LegacyPageShell className="careers-page logo-stage-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />
      <main className="career-experience" id="main">

        {/* HERO */}
        <section className="career-hero">
          <div className="career-container">
            <div className="career-hero-grid">
              <div className="career-hero-copy">
                <p className="career-eyebrow">
                  <span className="career-eyebrow-line" />
                  CAREERS AT VEVUILD
                </p>

                <h1>
                  Make your work
                  <span> mean something.</span>
                </h1>

                <p className="career-hero-description">
                  We bring thoughtful people and ambitious ideas together
                  to build intelligent software, practical AI solutions,
                  and technology that creates meaningful impact.
                </p>

                <div className="career-hero-actions">
                  <Link href="/contact" className="career-button">
                    Explore career paths
                    <span aria-hidden="true">↗</span>
                  </Link>

                  <Link
                    href="/about"
                    className="career-text-link"
                  >
                    How we hire
                    <span aria-hidden="true">↓</span>
                  </Link>
                </div>
              </div>

              <aside className="career-hero-aside">
                <span className="career-aside-index">OUR APPROACH</span>

                <p className="career-aside-statement">
                  Great technology is built by people who care
                  about the details.
                </p>

                <div className="career-aside-rule" />

                <div className="career-aside-bottom">
                  <span>THOUGHTFUL ENGINEERING</span>
                  <span>MEANINGFUL WORK</span>
                </div>
              </aside>
            </div>

            <div className="career-hero-bottom">
              <span>PEOPLE</span>
              <span className="career-bottom-line" />
              <span>IDEAS</span>
              <span className="career-bottom-line" />
              <span>ENGINEERING</span>
            </div>
          </div>
        </section>

        {/* CAREER PATHS */}
        <section
          className="career-section career-paths"
          id="career-paths"
        >
          <div className="career-container">
            <div className="career-section-heading">
              <div>
                <p className="career-eyebrow">
                  01 / FIND YOUR DIRECTION
                </p>

                <h2>
                  Different paths.
                  <span> One shared ambition.</span>
                </h2>
              </div>

              <p className="career-section-intro">
                Whether you are starting your career or bringing
                years of experience, there are different ways to
                contribute to meaningful work at VeVuild.
              </p>
            </div>

            <div className="career-track-grid">
              {careerTracks.map((track) => (
                <article className="career-track" key={track.number}>
                  <div className="career-track-top">
                    <span className="career-track-number">
                      {track.number}
                    </span>

                    <span className="career-track-label">
                      {track.label}
                    </span>
                  </div>

                  <h3>{track.title}</h3>

                  <p className="career-track-description">
                    {track.description}
                  </p>

                  <div className="career-track-divider" />

                  <p className="career-list-label">
                    AREAS OF INTEREST
                  </p>

                  <ul>
                    {track.highlights.map((item) => (
                      <li key={item}>
                        <span aria-hidden="true">↗</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="career-track-link"
                  >
                    Connect with our team
                    <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CURRENT OPPORTUNITIES */}
        <section
          className="career-section career-openings"
          id="open-roles"
        >
          <div className="career-container">
            <div className="career-opening-panel">
              <div className="career-opening-copy">
                <p className="career-eyebrow">
                  02 / CURRENT OPPORTUNITIES
                </p>

                <h2>
                  The right opportunity
                  <span> starts with clarity.</span>
                </h2>

                <p>
                  We believe in sharing genuine opportunities with
                  clear expectations. Any confirmed vacancies will
                  be listed here as recruitment opportunities
                  become available.
                </p>
              </div>

              <div className="career-opening-status">
                <span className="career-status-indicator" />

                <span>RECRUITMENT UPDATES</span>

                <h3>No open positions at the moment.</h3>

                <p>
                  We are not currently advertising any confirmed
                  vacancies. However, we welcome you to introduce
                  yourself and share your interests with our team.
                </p>

                <Link href="/contact" className="career-button">
                  Get in touch
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* OUR PRINCIPLES */}
        <section className="career-section career-culture">
          <div className="career-container">
            <div className="career-section-heading">
              <div>
                <p className="career-eyebrow">
                  03 / WHAT MATTERS HERE
                </p>

                <h2>
                  How we approach
                  <span> the work.</span>
                </h2>
              </div>

              <p className="career-section-intro">
                A strong team is shaped by the standards it brings
                to everyday decisions, collaboration, and execution.
              </p>
            </div>

            <div className="career-principles">
              {principles.map((item) => (
                <article
                  className="career-principle"
                  key={item.number}
                >
                  <span className="career-principle-number">
                    {item.number}
                  </span>

                  <div className="career-principle-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <span
                    className="career-principle-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HIRING PROCESS */}
        <section
          className="career-section career-process"
          id="our-process"
        >
          <div className="career-container">
            <div className="career-section-heading">
              <div>
                <p className="career-eyebrow">
                  04 / THE JOURNEY
                </p>

                <h2>
                  A clear process.
                  <span> A better conversation.</span>
                </h2>
              </div>

              <p className="career-section-intro">
                When opportunities become available, we aim to make
                every stage thoughtful, relevant, and transparent.
                The exact process may vary depending on the role.
              </p>
            </div>

            <div className="career-process-grid">
              {hiringSteps.map((step) => (
                <article
                  className="career-process-card"
                  key={step.number}
                >
                  <span className="career-process-number">
                    STEP {step.number}
                  </span>

                  <div className="career-process-marker" />

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="career-final-cta">
          <div className="career-container">
            <div className="career-cta-inner">
              <p className="career-eyebrow">
                05 / START A CONVERSATION
              </p>

              <h2>
                Good things begin
                <span> with a conversation.</span>
              </h2>

              <p>
                Tell us about your experience, your interests,
                and the kind of challenges you would love to work on.
              </p>

              <Link href="/contact" className="career-button">
                Connect with VeVuild
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </LegacyPageShell>
  );
}