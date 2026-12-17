"use client";

import Link from "next/link";

export default function GlobalError({ retry }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <main style={{ maxWidth: "640px", width: "100%" }}>
          <p
            style={{
              color: "#FF7900",
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}
          >
            VeVuild
          </p>
          <h1 style={{ fontSize: "clamp(30px, 5vw, 48px)", margin: "0 0 16px" }}>
            We hit an unexpected snag.
          </h1>
          <p style={{ color: "#C0C4C8", fontSize: "18px", lineHeight: 1.6, margin: "0 0 28px" }}>
            Please retry loading the application or navigate back to the home page.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <button
              type="button"
              onClick={() => retry()}
              style={{
                minHeight: "48px",
                padding: "12px 24px",
                backgroundColor: "#FF7900",
                color: "#0a0a0a",
                border: 0,
                fontWeight: 700,
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Reload Page
            </button>
            <Link
              href="/"
              style={{
                minHeight: "48px",
                padding: "12px 24px",
                border: "1.5px solid #C0C4C8",
                color: "#ffffff",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                fontWeight: 700,
                fontSize: "16px",
              }}
            >
              Back to Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
