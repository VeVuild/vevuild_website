/**
 * Zero-dependency Node.js high-concurrency load tester for local verification
 * when k6 is not installed. Simulates 1,000+ concurrent requests against
 * public pages, /api/health, and /api/contact.
 *
 * Usage:
 *   node scripts/loadtest/run-loadtest.mjs [BASE_URL] [CONCURRENCY] [DURATION_MS]
 */

const BASE_URL = (process.argv[2] || "http://127.0.0.1:3000").replace(/\/+$/, "");
const CONCURRENCY = Number(process.argv[3] || 1000);
const DURATION_MS = Number(process.argv[4] || 10000);

function percentile(sorted, p) {
  if (sorted.length === 0) return 0;
  const idx = Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length));
  return sorted[idx];
}

async function runStage(name, requestFn, concurrency, durationMs) {
  const latencies = [];
  const statusCounts = new Map();
  let errors = 0;
  const endAt = Date.now() + durationMs;

  async function worker(workerId) {
    while (Date.now() < endAt) {
      const start = performance.now();
      try {
        const res = await requestFn(workerId);
        const ms = performance.now() - start;
        latencies.push(ms);
        statusCounts.set(res.status, (statusCounts.get(res.status) || 0) + 1);
      } catch {
        errors++;
      }
    }
  }

  const startedAt = performance.now();
  await Promise.all(Array.from({ length: concurrency }, (_, i) => worker(i)));
  const totalSec = (performance.now() - startedAt) / 1000;

  latencies.sort((a, b) => a - b);
  const total = latencies.length + errors;
  console.log(`\n=== ${name} (concurrency=${concurrency}, duration=${totalSec.toFixed(2)}s) ===`);
  console.log(`Total requests: ${total} (${(total / totalSec).toFixed(1)} req/s)`);
  console.log(`Errors: ${errors}`);
  console.log(`Status codes:`, Object.fromEntries(statusCounts));
  console.log(
    `Latency (ms): p50=${percentile(latencies, 50).toFixed(1)} p95=${percentile(
      latencies,
      95
    ).toFixed(1)} p99=${percentile(latencies, 99).toFixed(1)} max=${(
      latencies[latencies.length - 1] || 0
    ).toFixed(1)}`
  );
}

async function main() {
  const routes = ["/", "/services", "/products", "/insights", "/about", "/contact", "/api/health"];
  await runStage(
    "Public Routes + Health (1000 concurrent)",
    async (id) => {
      const path = routes[id % routes.length];
      const res = await fetch(`${BASE_URL}${path}`, {
        signal: AbortSignal.timeout(10000),
      });
      await res.arrayBuffer();
      return res;
    },
    CONCURRENCY,
    DURATION_MS
  );

  await runStage(
    "Contact API Rate-Limit & Validation Burst (100 concurrent)",
    async (id) => {
      const res = await fetch(`${BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Forwarded-For": `10.1.${Math.floor(id / 10)}.${id % 10}`,
        },
        body: JSON.stringify({
          name: "Load Test User",
          email: `load-${id}@example.com`,
          company: "VeVuild",
          enquiryType: "Cloud & Backend Engineering",
          engagementModel: "Project-Based Development",
          projectStage: "Scaling an existing product",
          message: "Load testing the contact API endpoint validation and rate limiter.",
          website: "",
          loadedAt: Date.now() - 5000,
        }),
        signal: AbortSignal.timeout(10000),
      });
      await res.arrayBuffer();
      return res;
    },
    Math.min(100, CONCURRENCY),
    5000
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
