
import Link from "next/link";
import "../legal.css";
import LegacyPageShell from "../../components/layout/LegacyPageShell";
import JsonLd from "../../components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "../../lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Read the VeVuild privacy notice draft, including website enquiry information, data handling, retention, security, and privacy requests.",
  path: "/privacy",
});

const contents = [
  { id: "sec-1", title: "Website enquiries and information" },
  { id: "sec-2", title: "How information may be used" },
  { id: "sec-3", title: "Sharing and service providers" },
  { id: "sec-4", title: "Retention and security" },
  { id: "sec-5", title: "Cookies and technical information" },
  { id: "sec-6", title: "Privacy rights and requests" },
  { id: "sec-7", title: "Policy updates and contact" },
];

export default function PrivacyPage() {
  return (
    <LegacyPageShell className="legal-document-page privacy-page logo-stage-page">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <main className="legal-experience" id="main">

        {/* HERO */}
        <section className="legal-document-hero">
          <div className="legal-document-wrap">
            <div className="legal-document-kicker">
              <span />
              LEGAL / PRIVACY
            </div>

            <p className="legal-document-label">
              VEVUILD
            </p>

            <h1>
              Privacy <span>Policy.</span>
            </h1>

            <p className="legal-document-lead">
              How website enquiry information is intended to be handled,
              what still needs confirmation, and how privacy-related
              information should be communicated.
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

        {/* POLICY CONTENT */}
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
                <span>LEGAL / 01</span>
              </div>
            </aside>

            {/* DOCUMENT */}
            <div className="legal-document-body">

              <div className="legal-draft-banner">
                <span className="legal-draft-icon">i</span>
                <div>
                  <strong>Draft — operational and legal review required</strong>
                  <p>
                    This is a working policy draft, not the final published
                    privacy notice. Company data practices, service providers,
                    contact details, and applicable legal obligations must be
                    confirmed before publication.
                  </p>
                </div>
              </div>

              <div className="legal-document-intro">
                <p>
                  VeVuild respects the importance of personal
                  information. This document describes the information
                  associated with the current website enquiry experience
                  and the matters that must be confirmed before a final
                  privacy policy is issued.
                </p>
              </div>

              <article className="legal-document-section" id="sec-1">
                <span className="legal-section-number">01</span>
                <div>
                  <p className="legal-section-kicker">INFORMATION</p>
                  <h2>Website enquiries and information</h2>

                  <p>
                    The Contact page currently displays an enquiry form
                    preview. Its submission control is disabled, and the
                    page states that a secure enquiry service has not yet
                    been connected. The current form is therefore not
                    presented as a working submission channel.
                  </p>

                  <p>
                    Do not use the current preview form to send confidential,
                    sensitive, financial, or otherwise private information.
                  </p>

                  <h3>Information shown in the enquiry form</h3>

                  <p>
                    When a secure submission service is implemented, the
                    form is designed to request the following information:
                  </p>

                  <ul>
                    <li>Name and work email address.</li>
                    <li>Company or organisation, if provided.</li>
                    <li>Area of interest or requested service.</li>
                    <li>Preferred engagement model and project stage, if provided.</li>
                    <li>Details of the enquiry or project requirement.</li>
                  </ul>

                  <p>
                    These are the fields displayed in the current form
                    design. Their presence does not mean that the current
                    website is collecting or storing their values.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-2">
                <span className="legal-section-number">02</span>
                <div>
                  <p className="legal-section-kicker">PURPOSE</p>
                  <h2>How information may be used</h2>

                  <p>
                    Once an approved enquiry service is active, information
                    submitted by a visitor may be used for purposes such as:
                  </p>

                  <ul>
                    <li>Understanding and responding to business enquiries.</li>
                    <li>Assessing the requirements of a proposed project.</li>
                    <li>Discussing relevant services or engagement models.</li>
                    <li>Following up on a request where a response is appropriate.</li>
                  </ul>

                  <p>
                    The final policy must identify the actual purposes,
                    applicable legal basis, and communication practices
                    adopted by VeVuild. It must not describe
                    planned processing as an activity that is already taking
                    place.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-3">
                <span className="legal-section-number">03</span>
                <div>
                  <p className="legal-section-kicker">DISCLOSURE</p>
                  <h2>Sharing and service providers</h2>

                  <p>
                    The final policy must identify the external providers
                    involved in operating the website or handling enquiries,
                    where applicable. This may include website hosting,
                    form processing, business email, infrastructure, or
                    security providers.
                  </p>

                  <p>
                    The specific providers, their roles, relevant data
                    access, and any applicable cross-border processing
                    arrangements have not been verified in the information
                    currently available for this website.
                  </p>

                  <p>
                    A provider list and appropriate disclosures must be
                    confirmed before this section is treated as final.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-4">
                <span className="legal-section-number">04</span>
                <div>
                  <p className="legal-section-kicker">PROTECTION</p>
                  <h2>Retention and security</h2>

                  <p>
                    The company must establish how enquiry information
                    will be stored, who may access it, how long it will
                    be retained, and when it will be deleted or anonymised.
                  </p>

                  <p>
                    No specific retention period, hosting arrangement,
                    access-control configuration, encryption standard,
                    backup process, or security certification has been
                    confirmed for this website.
                  </p>

                  <p>
                    The final policy should describe the safeguards actually
                    implemented. It should not claim a particular security
                    measure or guarantee unless the company can verify it.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-5">
                <span className="legal-section-number">05</span>
                <div>
                  <p className="legal-section-kicker">WEBSITE TECHNOLOGY</p>
                  <h2>Cookies and technical information</h2>

                  <p>
                    Websites may process technical information through
                    hosting infrastructure, browser functions, cookies,
                    or analytics tools. The use of these technologies on
                    the final VeVuild website has not been confirmed in
                    the material available for this draft.
                  </p>

                  <p>
                    Before publication, the website owner should verify
                    whether analytics, advertising tools, session services,
                    cookies, or other tracking technologies are active.
                    Any required notice, choice, or consent mechanism
                    should reflect the actual implementation.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-6">
                <span className="legal-section-number">06</span>
                <div>
                  <p className="legal-section-kicker">INDIVIDUAL RIGHTS</p>
                  <h2>Privacy rights and requests</h2>

                  <p>
                    Individuals may have rights relating to personal
                    information under the privacy laws applicable to
                    their circumstances. The final policy must explain
                    which rights apply, how requests can be submitted,
                    how identity may be verified, and how requests
                    will be handled.
                  </p>

                  <p>
                    The Digital Personal Data Protection Act, 2023 and
                    the Digital Personal Data Protection Rules, 2025
                    should be considered where applicable. Their
                    commencement is phased, so the final notice must
                    be checked against the provisions in force when
                    the policy is published.
                  </p>

                  <p>
                    A dedicated privacy contact or grievance channel
                    has not yet been confirmed. The current Contact
                    page also displays a non-functional form preview
                    and should not be represented as an active privacy
                    request channel.
                  </p>
                </div>
              </article>

              <article className="legal-document-section" id="sec-7">
                <span className="legal-section-number">07</span>
                <div>
                  <p className="legal-section-kicker">UPDATES & CONTACT</p>
                  <h2>Policy updates and contact</h2>

                  <p>
                    This draft may be revised when the website&apos;s data
                    handling arrangements, service providers, contact
                    channels, or applicable legal requirements are
                    confirmed.
                  </p>

                  <p>
                    Before publication, VeVuild should
                    identify the responsible legal entity, its official
                    privacy contact, and the effective date of the
                    approved policy.
                  </p>

                  <p>
                    For general website information, visit the{" "}
                    <Link href="/contact">Contact page</Link>. Its current
                    enquiry form is a preview and is not a functioning
                    submission service.
                  </p>
                </div>
              </article>

              <div className="legal-final-notice">
                <strong>Publication approval required</strong>
                <p>
                  This document is not the final Privacy Policy. It
                  must be completed using verified company practices
                  and approved through appropriate legal review before
                  it is presented as an operative policy.
                </p>
              </div>

              <div className="legal-document-bottom">
                <Link href="/terms">
                  Read Terms of Use <span>↗</span>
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