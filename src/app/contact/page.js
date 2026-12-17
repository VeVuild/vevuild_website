
import Link from "next/link";
import "./contact.css";
import LegacyPageShell from "../../components/layout/LegacyPageShell";
import ContactForm from "../../components/contact/ContactForm";
import JsonLd from "../../components/seo/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Connect with VeVuild about custom software, web and mobile development, AI, cloud engineering, IoT, and technology partnerships.",
  path: "/contact",
});

const contactHighlights = [
  {
    number: "01",
    title: "Project-based development",
    description:
      "For defined software projects with a clear scope, agreed milestones, and specific deliverables.",
    tag: "DEFINED PROJECTS",
  },
  {
    number: "02",
    title: "MVP development",
    description:
      "For businesses and founders validating a product idea through product definition, development, and pilot delivery.",
    tag: "IDEAS TO MVPs",
  },
  {
    number: "03",
    title: "Long-term engineering partnership",
    description:
      "Work through dedicated development, product development partnerships, or technology consulting for architecture and product planning.",
    tag: "ONGOING COLLABORATION",
  },
];

export default function ContactPage() {
  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE_NAME}`,
    url: absoluteUrl("/contact"),
    description: metadata.description,
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <LegacyPageShell className="contact-page logo-stage-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd data={contactPageJsonLd} />
      <main id="main" className="contact-v2">

        {/* HERO */}
        <section className="contact-v2-hero">
          <div className="contact-v2-container">

            <div className="contact-v2-eyebrow">
              <span className="contact-v2-eyebrow-line" />
              CONTACT VEVUILD
            </div>

            <div className="contact-v2-hero-grid">
              <div className="contact-v2-hero-copy">
                <h1>
                  Let&apos;s build
                  <br />
                  something <span>meaningful.</span>
                </h1>

                <p className="contact-v2-lead">
                  We design, build, and scale digital products for
                  ambitious businesses. Tell us about your requirements,
                  the systems you want to improve, or the product you
                  want to bring to life.
                </p>

                <div className="contact-v2-hero-actions">
                  <a
                    href="/services"
                    className="contact-v2-primary-btn"
                  >
                    Discuss your project
                    <span aria-hidden="true">↗</span>
                  </a>

                  <a
                    href="/about"
                    className="contact-v2-text-link"
                  >
                    Explore engagement models
                  </a>
                </div>
              </div>

              <div className="contact-v2-hero-aside">
                <span className="contact-v2-aside-index">
                  VEVUILD / ENGINEERING
                </span>

                <div className="contact-v2-aside-rule" />

                <p>
                  Business requirements.
                  <br />
                  Thoughtful architecture.
                  <br />
                  Dependable digital products.
                </p>

                <span className="contact-v2-aside-bottom">
                  FROM IDEA TO DEPLOYMENT.
                </span>
              </div>
            </div>

            <div className="contact-v2-hero-bottom">
              <span>SOFTWARE ENGINEERING</span>
              <span>AI & MACHINE LEARNING</span>
              <span>CLOUD & BACKEND</span>
              <span>IOT & CONNECTED SYSTEMS</span>
            </div>

          </div>
        </section>

        {/* PROJECT ENQUIRY */}
        <section
          className="contact-v2-form-section"
          id="enquiry-form"
          aria-labelledby="contact-form-title"
        >
          <div className="contact-v2-container">

            <div className="contact-v2-section-intro">
              <div>
                <div className="contact-v2-eyebrow">
                  <span className="contact-v2-eyebrow-line" />
                  PROJECT ENQUIRY
                </div>

                <h2 id="contact-form-title">
                  Tell us what you&apos;re <span>building.</span>
                </h2>
              </div>

              <p>
                Share your business requirements, product idea, or
                technical challenge. A clear starting point helps
                define the right direction and scope.
              </p>
            </div>

            <div className="contact-v2-form-layout">

              {/* FORM */}
              <div className="contact-v2-form-card">
                <div className="contact-v2-form-card-top">
                  <div>
                    <span className="contact-v2-form-label">
                      NEW PROJECT ENQUIRY
                    </span>

                    <h3>What are you looking to build?</h3>
                  </div>

                  <span className="contact-v2-form-mark">
                    01 / 01
                  </span>
                </div>

                <ContactForm />
              </div>

              {/* PROJECT GUIDANCE */}
              <aside className="contact-v2-form-aside">
                <span className="contact-v2-aside-kicker">
                  START WITH THE REQUIREMENT
                </span>

                <h3>
                  Understand the problem.
                  <br />
                  Define the solution.
                </h3>

                <p>
                  Whether you&apos;re planning a new product or improving
                  an existing system, begin with the business need
                  and the outcome you want to achieve.
                </p>

                <div className="contact-v2-aside-list">
                  <div>
                    <span>01</span>
                    <p>Understand your objectives</p>
                  </div>

                  <div>
                    <span>02</span>
                    <p>Define requirements and scope</p>
                  </div>

                  <div>
                    <span>03</span>
                    <p>Identify the expected outcome</p>
                  </div>
                </div>

                <div className="contact-v2-aside-foot">
                  <span>VEVUILD</span>
                  <span>ENGINEERING / DELIVERY</span>
                </div>
              </aside>

            </div>
          </div>
        </section>

        {/* ENGAGEMENT MODELS */}
        <section
          className="contact-v2-options-section"
          id="contact-options"
          aria-labelledby="contact-options-title"
        >
          <div className="contact-v2-container">

            <div className="contact-v2-section-intro contact-v2-options-intro">
              <div>
                <div className="contact-v2-eyebrow">
                  <span className="contact-v2-eyebrow-line" />
                  ENGAGEMENT MODELS
                </div>

                <h2 id="contact-options-title">
                  Flexible ways to <span>work together.</span>
                </h2>
              </div>

              <p>
                Choose an engagement approach based on your project
                scope, product stage, and engineering requirements.
                These models support work from early product validation
                to ongoing product development.
              </p>
            </div>

            <div className="contact-v2-option-grid">
              {contactHighlights.map((item) => (
                <article
                  className="contact-v2-option-card"
                  key={item.number}
                >
                  <div className="contact-v2-option-top">
                    <span>{item.number}</span>

                    <span className="contact-v2-option-tag">
                      {item.tag}
                    </span>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <a
                    href="/services"
                    className="contact-v2-option-link"
                    aria-label={`Discuss this approach: ${item.title}`}
                  >
                    Discuss this approach
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>

            <div className="contact-v2-careers-note">
              <p>
                Exploring engineering opportunities or internships?
              </p>

              <Link href="/careers">
                Visit Careers
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

          </div>
        </section>

        {/* WORKING APPROACH */}
        <section className="contact-v2-closing">
          <div className="contact-v2-container">

            <div className="contact-v2-closing-inner">
              <div className="contact-v2-eyebrow">
                <span className="contact-v2-eyebrow-line" />
                HOW WE WORK
              </div>

              <h2>
                From business need
                <br />
                <span>to engineered solution.</span>
              </h2>

              <p>
                Our approach moves through understanding the
                requirement, defining scope, designing the product,
                building the solution, validating the result, and
                deploying it for use.
              </p>

              <div className="contact-v2-closing-actions">
                <Link
                  href="/services"
                  className="contact-v2-primary-btn"
                >
                  Explore our services
                  <span aria-hidden="true">↗</span>
                </Link>

                <Link
                  href="/about"
                  className="contact-v2-text-link"
                >
                  Get to know VeVuild
                </Link>
              </div>
            </div>

            <div className="contact-v2-closing-foot">
              <span>
                VEVUILD
              </span>

              <span>
                WE BUILD WHAT&apos;S NEXT.
              </span>
            </div>

          </div>
        </section>

      </main>
    </LegacyPageShell>
  );
}