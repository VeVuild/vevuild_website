"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, retry }) {
  useEffect(() => {
    if (error?.digest) {
      console.error(
        JSON.stringify({
          event: "route_error_boundary",
          digest: error.digest,
          timestamp: new Date().toISOString(),
        })
      );
    }
  }, [error]);

  return (
    <main id="main" className="sec-dark" style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <div className="wrap">
        <p className="kicker">Unexpected Error</p>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", marginBottom: "16px" }}>
          Something went wrong.
        </h1>
        <p className="page-lead" style={{ maxWidth: "36em", color: "var(--silver)", marginBottom: "28px" }}>
          We encountered a temporary issue while rendering this page. You can retry loading this section or return to the homepage.
        </p>
        <div className="b0-actions">
          <button type="button" className="btn" onClick={() => retry()}>
            Try Again
          </button>
          <Link href="/" className="btn-sec">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
