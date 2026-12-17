import { ImageResponse } from "next/og";

export const alt = "VeVuild — Engineering Intelligent Technology";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0a0a0a",
          color: "#ffffff",
          borderTop: "6px solid #FF7900",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#141414",
              border: "2px solid #2a2a2a",
              color: "#FF7900",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            V
          </div>
          <span
            style={{
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            VeVuild
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "920px",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#FF7900",
            }}
          >
            ENGINEERING INTELLIGENT TECHNOLOGY
          </span>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
            }}
          >
            We Build What&apos;s Next.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#C0C4C8",
            }}
          >
            Intelligent software, AI engineering, cloud systems, and connected
            technology for complex business environments.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2a2a2a",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#8b9198",
          }}
        >
          <span>Software · AI · Cloud · IoT &amp; Connected Systems</span>
          <span style={{ color: "#FF7900" }}>vevuild.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
