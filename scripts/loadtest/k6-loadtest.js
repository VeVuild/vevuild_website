import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://127.0.0.1:3000";

export const options = {
  scenarios: {
    public_browsing: {
      executor: "ramping-vus",
      startVUs: 50,
      stages: [
        { duration: "20s", target: 500 },
        { duration: "30s", target: 1000 },
        { duration: "30s", target: 1000 },
        { duration: "15s", target: 0 },
      ],
      exec: "browsePublic",
      gracefulRampDown: "10s",
    },
    contact_api_burst: {
      executor: "ramping-vus",
      startVUs: 5,
      stages: [
        { duration: "15s", target: 50 },
        { duration: "30s", target: 100 },
        { duration: "10s", target: 0 },
      ],
      exec: "submitContact",
      gracefulRampDown: "5s",
    },
  },
  thresholds: {
    "http_req_duration{scenario:public_browsing}": ["p(95)<500"],
    "http_req_failed{scenario:public_browsing}": ["rate<0.01"],
  },
};

export function browsePublic() {
  const routes = ["/", "/services", "/products", "/insights", "/about", "/contact"];
  const path = routes[Math.floor(Math.random() * routes.length)];
  const res = http.get(`${BASE_URL}${path}`);
  check(res, {
    "status is 200": (r) => r.status === 200,
  });

  const health = http.get(`${BASE_URL}/api/health`);
  check(health, {
    "health is 200": (r) => r.status === 200,
  });

  sleep(0.5);
}

export function submitContact() {
  const payload = JSON.stringify({
    name: "Load Test User",
    email: `loadtest-${__VU}@example.com`,
    company: "VeVuild LoadTest",
    enquiryType: "Cloud & Backend Engineering",
    engagementModel: "Project-Based Development",
    projectStage: "Scaling an existing product",
    message: "Automated load test payload validating rate limiting and validation.",
    website: "",
    loadedAt: Date.now() - 5000,
  });

  const res = http.post(`${BASE_URL}/api/contact`, payload, {
    headers: {
      "Content-Type": "application/json",
      "X-Forwarded-For": `10.0.${Math.floor(__VU / 250)}.${__VU % 250}`,
    },
  });

  check(res, {
    "contact returns 200, 429, or 503": (r) =>
      r.status === 200 || r.status === 429 || r.status === 503,
  });

  sleep(1);
}
