
import Link from "next/link";
import "../legal.css";
import LegacyPageShell from "../../components/layout/LegacyPageShell";
import JsonLd from "../../components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Review the draft website Terms of Use for VeVuild, including permitted use, intellectual property, website information, disclaimers, and enquiries.",
  path: "/terms",
});

const contents = [
  { id: "sec-1", title: "Acceptance and scope" },
  { id: "sec-2", title: "Website information" },
  { id: "sec-3", title: "Intellectual property" },
  { id: "sec-4", title: "Permitted website use" },
  { id: "sec-5", title: "External links and services" },
  { id: "sec-6", title: "Enquiries and service agreements" },
  { id: "sec-7", title: "Disclaimers and availability" },
  { id: "sec-8", title: "Limitation of liability" },
  { id: "sec-9", title: "Governing law and contact" },
];

export default function TermsPage() {
  return (
    <LegacyPageShell className="legal-document-page terms-page logo-stage-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms" },
        ])}
      />
      <main className="legal-experience" id="main">

        {/* HERO */}
        <section className="legal-document-hero">
          <div className="legal-document-wrap">
            <div className="legal-document-kicker">
              <span />
              LEGAL / WEBSITE TERMS
            </div>

            <p className="legal-document-label">
              VEVUILD
            </p>

            <h1>
              Terms of <span>Use.</span>
            </h1>

            <p className="legal-document-lead">
              The conditions intended to govern access to and use of the
              VeVuild website and its published materials.
            </p>

            <div className="legal-document-meta">
              <span>DOCUMENT STATUS</span>
              <strong>Draft for review</strong>
              <i />
              <span>PREPARED</span>
              <strong>15 December 2026</strong>
            </div>
          </div>
        </section>

        {/* TERMS CONTENT */}
        <section className="legal-document-content">
          <div className="legal-document-wrap legal-document-grid">

            {/* CONTENTS */}
            <aside className="legal-toc">
              <div className="legal-toc-heading">
                <span>DOCUMENT GUIDE</span>
                <strong>Contents</strong>
              </div>

              <ol>
                {contents.map((item, index) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {item.title}
                    </a>
                  </li>
                ))}
              </ol>

              <div className="legal-toc-footer">
                <span>VEVUILD</span>
                <span>LEGAL / 02</span>
              </div>
            </aside>

            {/* DOCUMENT */}
            <div className="legal-document-body">

              <div className="legal-draft-banner">
                <span className="legal-draft-icon">i</span>

                <div>
                  <strong>Draft — legal and company review required</strong>
                  <p>
                    These terms are a working draft, not a final
                    contractual document. The company&apos;s legal identity,
                    registered office, governing jurisdiction, and
                    final legal wording must be confirmed before
                    publication.
                  </p>
                </div>
              </div>

              <div className="legal-document-intro">
                <p>
                  This document sets out proposed basic conditions for
                  accessing and using the VeVuild website.
                  It is intended to cover the public website and its
                  informational content, not to replace a separate
                  agreement for software development, consulting,
                  product delivery, or other professional services.
                </p>
              </div>

              <article className="legal-document-section" id="sec-1">
                <span className="legal-section-number">01</span>

                <div>
                  <p className="legal-section-kicker">GENERAL</p>
                  <h2>Acceptance and scope</h2>

                  <p>
                    These draft terms are intended to apply to visitors
                    who access or use the VeVuild website.
                    They should be read together with any other notices
                    or policies expressly linked from the website.
                  </p>

                  <p>
                    Before these terms become effective, the company
                    must approve the final wording, identify the
                    contracting legal entity, and make the final
                    version available to visitors.
                  </p>

                  <p>
                    Where a separate written agreement applies to a
                    project or service, that agreement should set out
                    the specific commercial and delivery terms for
                    that engagement.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-2">
                <span className="legal-section-number">02</span>

                <div>
                  <p className="legal-section-kicker">INFORMATION</p>
                  <h2>Website information</h2>

                  <p>
                    The website is intended to provide general
                    information about VeVuild, its
                    areas of engineering capability, service
                    offerings, technology interests, and business
                    enquiry channels.
                  </p>

                  <p>
                    Website descriptions, examples, product information,
                    and other materials should not be treated as a
                    guaranteed specification, project commitment,
                    quotation, or offer to provide a particular
                    service unless this is expressly confirmed
                    through an authorised written agreement.
                  </p>

                  <p>
                    Visitors should discuss their specific requirements
                    with the company before relying on information
                    for a business or technical decision.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-3">
                <span className="legal-section-number">03</span>

                <div>
                  <p className="legal-section-kicker">OWNERSHIP</p>
                  <h2>Intellectual property</h2>

                  <p>
                    Website text, visual elements, logos, design
                    materials, graphics, and other content may be
                    protected by intellectual property laws.
                    Their respective owners retain their applicable
                    rights.
                  </p>

                  <p>
                    Unless permission is expressly granted or a legal
                    exception applies, visitors should not reproduce,
                    modify, distribute, commercially exploit, or
                    republish website materials without the required
                    authorisation.
                  </p>

                  <p>
                    Third-party names, marks, products, and references
                    remain subject to the rights of their respective
                    owners. Their appearance on the website does not
                    by itself imply endorsement or partnership.
                  </p>

                  <p>
                    The company should verify ownership and licensing
                    rights for all website assets before approving
                    this section for publication.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-4">
                <span className="legal-section-number">04</span>

                <div>
                  <p className="legal-section-kicker">RESPONSIBLE ACCESS</p>
                  <h2>Permitted website use</h2>

                  <p>
                    Visitors should use the website lawfully and in
                    a way that does not interfere with its operation,
                    availability, security, or other visitors&apos; access.
                  </p>

                  <p>Website visitors must not:</p>

                  <ul>
                    <li>
                      Use the website for unlawful, fraudulent, or
                      misleading activities.
                    </li>
                    <li>
                      Attempt unauthorised access to systems, accounts,
                      infrastructure, or restricted information.
                    </li>
                    <li>
                      Introduce malicious code, harmful files, or
                      disruptive automated activity.
                    </li>
                    <li>
                      Copy, extract, or misuse website content in a
                      way that infringes applicable rights.
                    </li>
                    <li>
                      Misrepresent an affiliation with VeVuild
                      Technologies or act on its behalf without authority.
                    </li>
                  </ul>
                </div>
              </article>

              <article className="legal-document-section" id="sec-5">
                <span className="legal-section-number">05</span>

                <div>
                  <p className="legal-section-kicker">EXTERNAL MATERIAL</p>
                  <h2>External links and services</h2>

                  <p>
                    The website may refer to external websites,
                    platforms, tools, or resources for additional
                    information. Such external services are operated
                    by their respective providers.
                  </p>

                  <p>
                    A link or reference does not automatically mean
                    that VeVuild owns, controls, endorses,
                    or has a formal relationship with the external
                    provider.
                  </p>

                  <p>
                    Visitors should review the applicable terms and
                    privacy notices of third-party services before
                    using them.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-6">
                <span className="legal-section-number">06</span>

                <div>
                  <p className="legal-section-kicker">BUSINESS ENQUIRIES</p>
                  <h2>Enquiries and service agreements</h2>

                  <p>
                    Information about custom software development,
                    web and mobile development, AI and machine learning,
                    cloud and backend engineering, IoT, and product
                    design is provided to help visitors understand
                    the company&apos;s areas of work.
                  </p>

                  <p>
                    Sending an enquiry does not by itself create a
                    client relationship, guarantee acceptance of a
                    project, establish a delivery deadline, or
                    form a service contract.
                  </p>

                  <p>
                    Project scope, deliverables, fees, timelines,
                    ownership of project-specific work, confidentiality,
                    support, and other engagement conditions should
                    be documented in a separate agreement signed
                    or otherwise accepted by the relevant parties.
                  </p>

                  <p>
                    The Contact page currently contains a form preview
                    and does not provide a working submission service.
                    Visitors should not treat it as confirmation that
                    an enquiry has been received.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-7">
                <span className="legal-section-number">07</span>

                <div>
                  <p className="legal-section-kicker">WEBSITE OPERATION</p>
                  <h2>Disclaimers and availability</h2>

                  <p>
                    Website information is provided for general
                    informational purposes. The company should take
                    reasonable steps to review published information,
                    but this draft does not promise that every page
                    will always be complete, current, error-free,
                    or continuously available.
                  </p>

                  <p>
                    Website features, content, links, and service
                    descriptions may be revised, updated, suspended,
                    or removed as the website and business evolve.
                  </p>

                  <p>
                    Nothing in these terms is intended to exclude
                    a consumer or other right, warranty, or protection
                    that cannot lawfully be excluded.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-8">
                <span className="legal-section-number">08</span>

                <div>
                  <p className="legal-section-kicker">RESPONSIBILITY</p>
                  <h2>Limitation of liability</h2>

                  <p>
                    To the extent permitted by applicable law,
                    the final terms may describe the limits of
                    responsibility associated with access to and
                    use of the informational website.
                  </p>

                  <p>
                    Any such limits must be appropriate to the
                    company&apos;s legal status, the nature of the
                    website, and the laws that apply to the visitor
                    and the company.
                  </p>

                  <p>
                    No wording in these terms should attempt to
                    exclude liability where such exclusion is
                    prohibited by applicable law.
                  </p>

                  <p>
                    Specific liability provisions for software,
                    consulting, or product engagements should be
                    addressed in the relevant signed service agreement.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-9">
                <span className="legal-section-number">09</span>

                <div>
                  <p className="legal-section-kicker">LEGAL DETAILS</p>
                  <h2>Governing law and contact</h2>

                  <p>
                    The governing law, jurisdiction, contracting
                    entity, and registered office must be confirmed
                    by VeVuild before these terms are
                    published as final.
                  </p>

                  <p>
                    The company&apos;s official legal name and an
                    appropriate contact channel should also be
                    included in the approved version.
                  </p>

                  <p>
                    For general website information, visit the{" "}
                    <Link href="/contact">Contact page</Link>.
                    The enquiry form currently shown there is
                    a non-functional preview.
                  </p>
                </div>
              </article>

              <div className="legal-final-notice">
                <strong>Publication approval required</strong>
                <p>
                  This draft is not a final Terms of Use and should
                  not be relied upon as an operative contract.
                  The legal entity, jurisdiction, rights, disclaimers,
                  and final wording must be reviewed and approved
                  before publication.
                </p>
              </div>

              <div className="legal-document-bottom">
                <Link href="/privacy">
                  Read Privacy Policy <span>↗</span>
                </Link>

                <Link href="/contact">
                  Contact page <span>↗</span>
                </Link>
              </div>

            </div>
          </div>
        </section>

      </main>
    </LegacyPageShell>
  );
}