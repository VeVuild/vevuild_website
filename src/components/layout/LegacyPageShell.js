import LegacyHeader from "./LegacyHeader";
import LegacyFooter from "./LegacyFooter";

export default function LegacyPageShell({ children, className = "" }) {
  return (
    <div className={`legacy-site ${className}`.trim()}>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <LegacyHeader />
      {children}
      <LegacyFooter />
    </div>
  );
}
