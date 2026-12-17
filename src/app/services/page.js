
import Link from "next/link";
import "./services.css";
import LegacyPageShell from "../../components/layout/LegacyPageShell";
import JsonLd from "../../components/seo/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore custom software, web and mobile development, AI and machine learning, cloud and backend engineering, IoT systems, and UI/UX design.",
  path: "/services",
});

const services = [
  {
    id: "custom-software",
    number: "01",
    category: "01 / Software Engineering",
    title: "Custom Software Development",
    outcome:
      "Build business-focused software designed around your operational needs and product goals.",
    capabilities: [
      "Custom software and digital product development",
      "Backend systems, databases, and REST API development",
      "Application integration and system connectivity",
      "Development using JavaScript, TypeScript, Python, Node.js, and Django",
    ],
  },
  {
    id: "web-mobile",
    number: "02",
    category: "02 / Digital Products",
    title: "Web & Mobile Development",
    outcome:
      "Create responsive digital experiences for customers, teams, and connected business operations.",
    capabilities: [
      "Responsive web application development",
      "Mobile application development",
      "React and Next.js based interfaces",
      "Integrated and user-focused digital experiences",
    ],
  },
  {
    id: "ai-ml",
    number: "03",
    category: "03 / Intelligent Technology",
    title: "AI & Machine Learning",
    outcome:
      "Bring intelligence into digital products through practical AI and machine learning capabilities.",
    capabilities: [
      "Applied machine learning solutions",
      "Computer vision capabilities",
      "Large Language Model (LLM) integrations",
      "AI-enabled features for business workflows and data",
    ],
  },
  {
    id: "cloud-backend",
    number: "04",
    category: "04 / Cloud Infrastructure",
    title: "Cloud & Backend Engineering",
    outcome:
      "Develop reliable backend foundations and deployment environments for digital products.",
    capabilities: [
      "Backend architecture and development",
      "Cloud deployment solutions",
      "Docker and container-based environments",
      "CI/CD workflows and deployment automation",
    ],
  },
  {
    id: "iot-connected",
    number: "05",
    category: "05 / Connected Systems",
    title: "IoT & Connected Systems",
    outcome:
      "Connect devices, vehicles, and operational data through connected technology systems.",
    capabilities: [
      "Connected vehicle and IoT systems",
      "GPS and vehicle telemetry integration",
      "CAN and OBD-II based connectivity",
      "EV technology and fleet system capabilities",
    ],
  },
  {
    id: "ui-ux-design",
    number: "06",
    category: "06 / Product Experience",
    title: "UI/UX & Product Design",
    outcome:
      "Shape intuitive digital products with thoughtful user experiences and interface design.",
    capabilities: [
      "User interface and experience design",
      "Digital product design",
      "Reusable interface components and design systems",
      "User-focused design aligned with business requirements",
    ],
  },
];

const engineeringFocus = [
  {
    number: "01",
    title: "Digital Engineering",
    description: "Custom software, web and mobile applications.",
    symbol: "▦",
  },
  {
    number: "02",
    title: "Intelligent Systems",
    description: "AI, machine learning and computer vision.",
    symbol: "✳",
  },
  {
    number: "03",
    title: "Connected Technology",
    description: "Cloud, IoT, vehicle telemetry and connected systems.",
    symbol: "⌁",
  },
];

export default function ServicesPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Software, AI, Cloud & Connected Systems Engineering",
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    url: absoluteUrl("/services"),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engineering Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.outcome,
          url: absoluteUrl(`/services#${service.id}`),
        },
      })),
    },
  };

  return (
    <LegacyPageShell className="services-page logo-stage-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd data={serviceJsonLd} />
      <main id="main">
        <section className="page-hero svc-hero">
          <div className="wrap svc-hero-inner">
            <div className="svc-hero-grid">
              <div className="svc-hero-copy">
                <p className="kicker">Services</p>

                <h1>
                  Intelligent software and connected technology, built around
                  business requirements.
                </h1>

                <p className="page-lead">
                  From custom software and digital products to AI, cloud
                  engineering, and connected systems, we bring together the
                  capabilities needed to develop reliable technology
                  solutions.
                </p>
              </div>

              <aside
                className="svc-focus-panel"
                aria-label="Our engineering focus"
              >
                <p className="kicker">Our Engineering Focus</p>

                <h2>
                  Technology that connects ideas to real-world solutions.
                </h2>

                <div className="svc-focus-list">
                  {engineeringFocus.map((item) => (
                    <div className="svc-focus-item" key={item.number}>
                      <span className="svc-focus-icon" aria-hidden="true">
                        {item.symbol}
                      </span>

                      <div>
                        <h3>
                          <span>{item.number} - </span>
                          {item.title}
                        </h3>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="svc-focus-foot">
                  From Product Design to Engineering
                </p>
              </aside>
            </div>

            <nav className="anchor-nav svc-rail" aria-label="Service sections">
              {services.map((service) => (
                <a
                  className="cap-chip"
                  href={`#${service.id}`}
                  key={service.id}
                >
                  {service.number} {service.title}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section
          className="sec-dark svc-showcase"
          aria-label="Service capabilities"
        >
          <div className="wrap service-list">
            {services.map((service) => (
              <article
                className="service-block svc-card reveal"
                id={service.id}
                data-num={service.number}
                key={service.id}
              >
                <span className="svc-num" aria-hidden="true">
                  {service.number}
                </span>

                <div className="svc-head">
                  <p className="kicker">{service.category}</p>
                  <h2>{service.title}</h2>
                  <p className="service-outcome">{service.outcome}</p>
                </div>

                <ul className="cap-list">
                  {service.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-band" aria-labelledby="services-cta">
          <div className="wrap cta-inner reveal">
            <div>
              <p className="kicker">Start Scoping</p>
              <h2 id="services-cta">
                Have a system or workflow in mind?
              </h2>
              <p>
                Share your requirements so we can explore a practical
                technical direction for your project.
              </p>
            </div>

            <Link className="btn" href="/contact">
              Discuss a Project
            </Link>
          </div>
        </section>
      </main>
    </LegacyPageShell>
  );
}