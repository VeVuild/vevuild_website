
import Link from "next/link";

export default function LegacyFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">VeVuild</p>
            <p className="footer-desc">
              Engineering custom software, intelligent AI solutions,
              and connected technology for evolving business needs.
            </p>
          </div>

          <div className="footer-col">
            <h3>Navigation</h3>
            <ul className="footer-list">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/products">Products &amp; Solutions</Link></li>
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
            <h3>Explore</h3>
            <ul className="footer-list">
              <li><Link href="/services">Our Capabilities</Link></li>
              <li><Link href="/products">Our Products</Link></li>
              <li><Link href="/industries">Industries We Serve</Link></li>
              <li><Link href="/contact">Start a Conversation</Link></li>
            </ul>
          </div>
        </div>

        <p className="footer-wordmark" aria-hidden="true">
          VeVuild
        </p>

        <div className="footer-bottom">
          <p>© 2026 VeVuild</p>
          <div className="footer-legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}