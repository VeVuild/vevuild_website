import Link from "next/link";
import "./industries.css";
import LegacyPageShell from "../../components/layout/LegacyPageShell";
import JsonLd from "../../components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Industries",
  description:
    "Explore potential applications of software engineering, AI automation, and system integration across healthcare, finance, retail, education, manufacturing, and logistics.",
  path: "/industries",
});

const industries = [
  {
    number: "01",
    name: "Healthcare",
    description:
      "Potential applications include clinical scheduling, secure document workflows, administrative automation, and privacy-aware information systems.",
  },
  {
    number: "02",
    name: "Finance",
    description:
      "Software can support document processing, reporting workflows, structured data verification, and auditable system integrations.",
  },
  {
    number: "03",
    name: "Retail",
    description:
      "Digital platforms can connect storefronts, inventory workflows, customer support, and operational reporting.",
  },
  {
    number: "04",
    name: "Education",
    description:
      "Technology can support learning platforms, administrative workflows, accessible digital experiences, and study assistance tools.",
  },
  {
    number: "05",
    name: "Manufacturing",
    description:
      "Connected software systems can support production reporting, supplier coordination, operational dashboards, and maintenance workflows.",
  },
  {
    number: "06",
    name: "Logistics",
    description:
      "Potential solutions include dispatch platforms, shipment tracking integrations, workflow automation, and exception management.",
  },
];

const capabilities = [
  { label: "AI & Machine Learning", href: "/services#ai-ml" },
  { label: "AI Automation", href: "/services#ai-automation" },
  { label: "Custom Software", href: "/services#custom-software" },
  { label: "Web & Mobile Apps", href: "/services#web-mobile" },
  { label: "API Integration", href: "/services#api-integration" },
  { label: "Cloud Solutions", href: "/services#cloud-solutions" },
];

export default function IndustriesPage() {
  return (
    <LegacyPageShell className="industries-page logo-stage-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <main id="main">
        <section className="page-hero">
          <div className="wrap">
            <p className="kicker">Industries</p>
            <h1>Applied intelligence across business sectors.</h1>
            <p className="page-lead">
              Explore how software engineering, AI-enabled workflows,
              and system integration can address different operational
              requirements across industries.
            </p>
          </div>
        </section>

        <section className="sec-dark" aria-labelledby="sectors-title">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">Sector Applications</p>
                <h2 id="sectors-title">Potential industry applications.</h2>
              </div>
            </div>

            <div className="industries-grid">
              {industries.map((industry) => (
                <article className="industry-card" key={industry.number}>
                  <p className="card-num">SECTOR {industry.number}</p>
                  <h3>{industry.name}</h3>
                  <p>{industry.description}</p>
                </article>
              ))}
            </div>

            <p className="placeholder-note">
              These sectors represent potential application areas.
              Specific industry engagements, deployments, and case
              studies will be published after confirmation.
            </p>
          </div>
        </section>

        <section className="sec-surface" aria-labelledby="sector-chips">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="kicker">Capabilities Applied</p>
                <h2 id="sector-chips">
                  Every project starts with the right engineering approach.
                </h2>
              </div>
            </div>

            <div className="chips-row">
              {capabilities.map((capability) => (
                <Link
                  className="chip-link"
                  href={capability.href}
                  key={capability.href}
                >
                  {capability.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-band" aria-labelledby="industries-cta">
          <div className="wrap cta-inner">
            <div>
              <p className="kicker">Industry Consultation</p>
              <h2 id="industries-cta">
                Working in a specialized business sector?
              </h2>
              <p>
                Discuss your operational requirements and explore
                software or AI workflows suited to your environment.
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
