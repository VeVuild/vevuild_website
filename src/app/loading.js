export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0a0a0a",
        color: "#C0C4C8",
        fontSize: "15px",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
      }}
    >
      <span>Loading…</span>
    </div>
  );
}
