import Link from "next/link";
import LegacyPageShell from "../components/layout/LegacyPageShell";

const suggestedRoutes = [
  { label: "Services", href: "/services" },
  { label: "Products & Solutions", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "About Us", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];

export default function NotFound() {
  return (
    <LegacyPageShell className="not-found-page">
      <main id="main">
        <section className="not-found" aria-labelledby="not-found-heading">
          <div className="wrap">
            <p className="not-found-code" aria-hidden="true">
              404
            </p>

            <p className="kicker">Page Not Found</p>

            <h1 id="not-found-heading">This route does not exist.</h1>

            <p className="page-lead">
              The page you requested may have moved or is unavailable. Explore
              our core sections below or return to the homepage.
            </p>

            <div className="b0-actions">
              <Link href="/" className="btn">
                Back to Home
              </Link>

              <Link href="/contact" className="btn-sec">
                Contact Us
              </Link>
            </div>

            <nav
              className="chips-row"
              aria-label="Popular pages"
              style={{ marginTop: "32px", justifyContent: "center" }}
            >
              {suggestedRoutes.map((route) => (
                <Link
                  className="chip-link"
                  href={route.href}
                  key={route.href}
                >
                  {route.label}
                </Link>
              ))}
            </nav>
          </div>
        </section>
      </main>
    </LegacyPageShell>
  );
}
