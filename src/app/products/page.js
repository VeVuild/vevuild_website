
import Link from "next/link";
import "../industries/industries.css";
import LegacyPageShell from "../../components/layout/LegacyPageShell";
import JsonLd from "../../components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Products & Solutions",
  description:
    "Explore VeVuild products and connected mobility solutions engineered for automotive, logistics, startups, and enterprise environments.",
  path: "/products",
});

const industries = [
  {
    number: "01",
    name: "Automotive & Mobility",
    description:
      "EV manufacturers, automotive companies, fleet operators, and mobility startups building connected vehicle and intelligent mobility solutions.",
  },
  {
    number: "02",
    name: "Logistics & Transportation",
    description:
      "Logistics companies, last-mile operators, commercial fleets, and transportation businesses seeking connected systems and operational technology.",
  },
  {
    number: "03",
    name: "Startups & SMEs",
    description:
      "MVP development, SaaS products, digital transformation, and technology partnerships that help growing businesses build and evolve digital products.",
  },
  {
    number: "04",
    name: "Enterprise",
    description:
      "Custom platforms, system integrations, product modernization, and engineering support for established organizations.",
  },
];

const capabilities = [
  "Custom Software Development",
  "Web & Mobile Development",
  "AI & Machine Learning",
  "Cloud & Backend Engineering",
  "IoT & Connected Systems",
  "UI/UX & Product Design",
];

export default function IndustriesPage() {
  return (
    <LegacyPageShell className="industries-page logo-stage-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products & Solutions", path: "/products" },
        ])}
      />
      <main id="main">
        <section className="page-hero">
          <div className="wrap">
            <p className="kicker">Industries</p>

            <h1>Applied intelligence across business sectors.</h1>

            <p className="page-lead">
              From connected mobility and transportation to emerging
              businesses and enterprise platforms, we build technology
              around real business requirements.
            </p>
          </div>
        </section>

        <section className="sec-dark" aria-labelledby="sectors-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">Industry Focus</p>
                <h2 id="sectors-title">
                  Technology across mobility and beyond.
                </h2>
              </div>
            </div>

            <div className="industries-grid">
              {industries.map((industry) => (
                <article
                  className="industry-card"
                  key={industry.number}
                >
                  <p className="card-num">
                    SECTOR {industry.number}
                  </p>

                  <h3>{industry.name}</h3>

                  <p>{industry.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="sec-surface"
          aria-labelledby="sector-chips"
        >
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">Engineering Capabilities</p>

                <h2 id="sector-chips">
                  The technology behind every solution.
                </h2>
              </div>
            </div>

            <div className="chips-row">
              {capabilities.map((capability) => (
                <Link
                  className="chip-link"
                  href="/services"
                  key={capability}
                >
                  {capability}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section
          className="cta-band"
          aria-labelledby="industries-cta"
        >
          <div className="wrap cta-inner">
            <div>
              <p className="kicker">Industry Consultation</p>

              <h2 id="industries-cta">
                Building something for your industry?
              </h2>

              <p>
                Tell us about your business requirements and explore
                the right software, AI, or connected technology
                approach for your next project.
              </p>
            </div>

            <Link className="btn" href="/contact">
              Start a Conversation
            </Link>
          </div>
        </section>
      </main>
    </LegacyPageShell>
  );
}