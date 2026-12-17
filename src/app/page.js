
import Link from "next/link";
import "./home.css";
import Header from "../components/Header";
import HeroVisual from "../components/HeroVisual";
import { buildPageMetadata } from "../lib/seo";

export const metadata = buildPageMetadata({
  description:
    "VeVuild engineers custom software, artificial intelligence, cloud infrastructure, and connected IoT systems that help businesses solve complex challenges.",
  path: "/",
});

const services = [
  {
    number: "01",
    title: "Custom Software Development",
    description:
      "Purpose-built software applications and platforms designed around specific business requirements, operational workflows, and long-term product goals.",
  },
  {
    number: "02",
    title: "Web & Mobile Development",
    description:
      "Responsive web applications and mobile experiences engineered for usability, performance, and dependable digital interactions.",
  },
  {
    number: "03",
    title: "AI & Machine Learning",
    description:
      "Artificial intelligence, machine learning, and computer vision solutions that turn data into useful insights and practical capabilities.",
  },
  {
    number: "04",
    title: "Cloud & Backend Engineering",
    description:
      "Scalable backend systems, APIs, cloud-ready architectures, and reliable infrastructure for connected digital products.",
  },
  {
    number: "05",
    title: "IoT & Connected Systems",
    description:
      "Connected technology integrating IoT devices, vehicle telemetry, GPS, and data systems for smarter mobility and operational visibility.",
  },
  {
    number: "06",
    title: "UI/UX & Product Design",
    description:
      "User-focused interface and product experiences that bring clarity, usability, and consistency to complex digital applications.",
  },
];


const advantages = [
  {
    title: "Business-first engineering",
    description:
      "We begin with business objectives and real operational challenges, aligning technology decisions with practical outcomes.",
  },
  {
    title: "Mobility domain expertise",
    description:
      "Our technical focus includes connected vehicles, EV technology, vehicle telemetry, CAN, IoT, and fleet-related systems.",
  },
  {
    title: "Multidisciplinary engineering",
    description:
      "We bring together software development, AI, cloud, connected systems, and product design to address complex technology requirements.",
  },
  {
    title: "Product-focused thinking",
    description:
      "From early-stage MVPs to evolving digital products, we focus on building maintainable solutions that can grow with business needs.",
  },
];

const industries = [
  "Automotive & Mobility",
  "Logistics & Transportation",
  "Startups & SMEs",
  "Enterprise",
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>

      <Header />

      <main id="main">
        <section className="flight" aria-label="VeVuild overview">
          <div className="stage">
            <div className="hero-fallback" aria-hidden="true" />
            <HeroVisual />

            <div className="beat b0">
              <div className="b0-inner">
                <p className="kicker intro-kicker">
                  ENGINEERING INTELLIGENT TECHNOLOGY
                </p>

                <h1>
                  Engineering the <i>Future</i> of Technology.
                </h1>

                <p className="b0-lead">
                  We engineer software, artificial intelligence, cloud, and
                  connected technology solutions that help businesses solve
                  complex challenges and build for what comes next.
                </p>

                <div className="b0-actions">
                  <Link className="btn" href="/contact">
                    Start a Project
                  </Link>
                  <Link className="btn-sec" href="/services">
                    Explore Services
                  </Link>
                </div>

                <div className="b0-chips" aria-label="Core capabilities">
                  {[
                    "Custom Software",
                    "Web & Mobile",
                    "Artificial Intelligence",
                    "Cloud Engineering",
                    "IoT & Connected Systems",
                    "UI/UX & Product Design",
                  ].map((item) => (
                    <Link className="cap-chip" href="/services" key={item}>
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="beat b1">
              <div className="beat-copy">
                <p className="kicker">01 / Intelligence</p>
                <h2>Intelligent</h2>
                <p>
                  Apply artificial intelligence, machine learning, and
                  computer vision to transform data into practical insights
                  and capabilities.
                </p>
              </div>
            </div>

            <div className="beat b2">
              <div className="beat-copy">
                <p className="kicker">02 / Engineering</p>
                <h2>Engineered</h2>
                <p>
                  Build dependable software, backend architectures, cloud
                  infrastructure, and connected digital applications.
                </p>
              </div>
            </div>

            <div className="beat b3">
              <div className="beat-copy">
                <p className="kicker">03 / Connected Technology</p>
                <h2>Connected</h2>
                <p>
                  Bring software, IoT, vehicle data, and intelligent systems
                  together to support evolving mobility and business needs.
                </p>
              </div>
            </div>

            <p className="scan-tag" aria-hidden="true">
              <span className="dot" />
              <span>Scroll to explore</span>
            </p>
          </div>
        </section>

        <section className="sec-dark" aria-labelledby="intro-title">
          <div className="wrap intro-grid reveal">
            <div>
              <p className="kicker">Who We Are</p>
              <h2 id="intro-title">
                Engineering intelligent solutions for a connected world.
              </h2>
            </div>

            <p className="intro-body">
              VeVuild works across software engineering,
              artificial intelligence, cloud technologies, IoT, and connected
              mobility. Our focus is on developing practical digital products,
              intelligent applications, and scalable technology systems
              that address real business and operational challenges.
            </p>
          </div>
        </section>

        <section className="sec-surface" aria-labelledby="cap-title">
          <div className="wrap">
            <div className="sec-head reveal">
              <div>
                <p className="kicker">Core Capabilities</p>
                <h2 id="cap-title">
                  Six disciplines. One engineering mindset.
                </h2>
              </div>
              <Link className="btn-sec" href="/services">
                View All Services
              </Link>
            </div>

            <div className="cards-grid reveal">
              {services.map((service) => (
                <Link
                  className="card"
                  href="/services"
                  key={service.number}
                >
                  <div>
                    <p className="card-num">{service.number}</p>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <span className="card-arrow">
                    Explore capability &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="why-band" aria-labelledby="why-title">
          <div className="wrap">
            <div className="reveal">
              <p className="kicker">Why VeVuild</p>
              <h2 id="why-title">
                Built around business needs and engineering expertise.
              </h2>
              <p className="why-lead">
                We combine business-first thinking, software engineering,
                intelligent technologies, and connected systems to develop
                practical solutions for evolving business challenges.
              </p>
            </div>

            <div className="why-grid reveal">
              {advantages.map((item) => (
                <article className="why-item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec-dark" aria-labelledby="ind-title">
          <div className="wrap">
            <div className="sec-head reveal">
              <div>
                <p className="kicker">Industries We Serve</p>
                <h2 id="ind-title">
                  Technology for mobility, logistics, and growing businesses.
                </h2>
              </div>
              <Link className="btn-sec" href="/industries">
                Explore Industries
              </Link>
            </div>

            <div className="chips-row reveal" aria-label="Target industries">
              {industries.map((industry) => (
                <Link
                  className="chip-link"
                  href="/industries"
                  key={industry}
                >
                  {industry}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-band" aria-labelledby="cta-title">
          <div className="wrap cta-inner reveal">
            <div>
              <p className="kicker">Let&apos;s Build What&rsquo;s Next</p>
              <h2 id="cta-title">Have a challenge worth solving?</h2>
              <p>
                Tell us about your business goals, software requirements,
                connected technology needs, or next product initiative.
              </p>
            </div>
            <Link className="btn" href="/contact">
              Start a Project
            </Link>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <p className="footer-brand">VeVuild</p>
              <p className="footer-desc">
                Engineering software, artificial intelligence, and connected
                technology solutions for evolving business needs.
              </p>
            </div>

            <div className="footer-col">
              <h3>Navigation</h3>
              <ul className="footer-list">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/products">Products & Solutions</Link></li>
                <li><Link href="/industries">Industries</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Company</h3>
              <ul className="footer-list">
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/careers">Careers</Link></li>
                <li><Link href="/insights">Insights</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Connect</h3>
              <ul className="footer-list">
                <li><Link href="/contact">Contact Information</Link></li>
                <li><Link href="/contact">Get in Touch</Link></li>
              </ul>
            </div>
          </div>

          <p className="footer-wordmark" aria-hidden="true">
            VeVuild
          </p>

          <div className="footer-bottom">
            <p>&copy; 2026 VeVuild</p>
            <div className="footer-legal">
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}