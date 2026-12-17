import { NextResponse } from "next/server";

const BLOCKED_PATH_PREFIXES = [
  "/.env",
  "/.git",
  "/.svn",
  "/.hg",
  "/.aws",
  "/.ds_store",
  "/wp-admin",
  "/wp-login",
  "/wp-content",
  "/wp-includes",
  "/xmlrpc.php",
  "/phpmyadmin",
  "/pma",
  "/cgi-bin",
  "/server-status",
  "/vendor/phpunit",
  "/actuator",
  "/etc/passwd",
];

const BAD_BOT_PATTERN =
  /\b(sqlmap|nikto|nessus|masscan|zgrab|dirbuster|gobuster|wpscan|acunetix|nuclei|hydra)\b/i;

const MAX_MUTATION_BODY_BYTES = 32 * 1024;

function applyProxySecurityHeaders(response) {
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return response;
}

export function proxy(request) {
  const { nextUrl, headers, method } = request;
  const pathname = nextUrl.pathname.toLowerCase();

  // 1. Block common vulnerability scanner / sensitive paths
  if (
    BLOCKED_PATH_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    ) ||
    pathname.endsWith(".php") ||
    pathname.endsWith(".env")
  ) {
    const res = new NextResponse("Not Found", { status: 404 });
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return applyProxySecurityHeaders(res);
  }

  // 2. Basic malicious scanner UA filtering
  const ua = headers.get("user-agent") || "";
  if (BAD_BOT_PATTERN.test(ua)) {
    return applyProxySecurityHeaders(
      new NextResponse("Forbidden", { status: 403 })
    );
  }

  // 3. Enforce request body size cap on mutating HTTP methods
  if (method === "POST" || method === "PUT" || method === "PATCH") {
    const contentLength = Number(headers.get("content-length") || "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_MUTATION_BODY_BYTES) {
      return applyProxySecurityHeaders(
        NextResponse.json(
          { ok: false, error: "Request payload too large." },
          { status: 413 }
        )
      );
    }
  }

  // 4. Enforce HTTPS redirect in production behind proxy when FORCE_HTTPS=true
  if (
    process.env.NODE_ENV === "production" &&
    process.env.FORCE_HTTPS === "true" &&
    headers.get("x-forwarded-proto") === "http"
  ) {
    const host = headers.get("host") || nextUrl.host;
    const isLocal =
      host.startsWith("localhost") ||
      host.startsWith("127.0.0.1") ||
      host.startsWith("[::1]");
    if (!isLocal) {
      const httpsUrl = new URL(request.url);
      httpsUrl.protocol = "https:";
      httpsUrl.host = host;
      return NextResponse.redirect(httpsUrl, 301);
    }
  }

  const response = NextResponse.next();
  return applyProxySecurityHeaders(response);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|opengraph-image).*)",
  ],
};
