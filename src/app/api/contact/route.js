import { NextResponse } from "next/server";
import { contactSchema } from "../../../lib/contact-schema";
import { rateLimit } from "../../../lib/rate-limit";
import { sendContactEmail } from "../../../lib/mailer";

const MAX_PAYLOAD_BYTES = 16 * 1024;
const MIN_HUMAN_SUBMIT_MS = 1500;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000;

function getClientIp(request) {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function isOriginAllowed(request) {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite === "cross-site") {
    return false;
  }

  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser or same-origin callers without Origin header

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = (
      request.headers.get("x-forwarded-host") ||
      request.headers.get("host") ||
      ""
    ).toLowerCase();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    const configuredHost = siteUrl ? new URL(siteUrl).host.toLowerCase() : "";

    return (
      originHost === requestHost ||
      (configuredHost !== "" && originHost === configuredHost)
    );
  } catch {
    return false;
  }
}

async function verifyCaptcha(token, ip) {
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!token || typeof token !== "string") return false;
    const body = new URLSearchParams({
      secret: turnstileSecret,
      response: token,
      ...(ip !== "unknown" ? { remoteip: ip } : {}),
    });
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        signal: AbortSignal.timeout(5000),
      }
    );
    const data = await res.json();
    return Boolean(data?.success);
  }

  const hcaptchaSecret = process.env.HCAPTCHA_SECRET_KEY;
  if (hcaptchaSecret) {
    if (!token || typeof token !== "string") return false;
    const body = new URLSearchParams({
      secret: hcaptchaSecret,
      response: token,
      ...(ip !== "unknown" ? { remoteip: ip } : {}),
    });
    const res = await fetch("https://api.hcaptcha.com/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(5000),
    });
    const data = await res.json();
    return Boolean(data?.success);
  }

  return true;
}

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow",
      ...extraHeaders,
    },
  });
}

export async function POST(request) {
  try {
    if (!isOriginAllowed(request)) {
      return jsonResponse(
        { ok: false, error: "Request origin is not permitted." },
        403
      );
    }

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return jsonResponse(
        { ok: false, error: "Unsupported content type." },
        415
      );
    }

    const contentLength = Number(request.headers.get("content-length") || "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_PAYLOAD_BYTES) {
      return jsonResponse(
        { ok: false, error: "Request payload is too large." },
        413
      );
    }

    const ip = getClientIp(request);
    const rl = await rateLimit({
      namespace: "contact",
      identifier: ip,
      limit: 5,
      windowSeconds: 600,
    });

    const rateLimitHeaders = {
      "X-RateLimit-Limit": String(rl.limit),
      "X-RateLimit-Remaining": String(rl.remaining),
      "Retry-After": String(rl.retryAfter),
    };

    if (!rl.allowed) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Too many enquiries submitted from this address. Please wait a few minutes and try again.",
        },
        429,
        rateLimitHeaders
      );
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_PAYLOAD_BYTES) {
      return jsonResponse(
        { ok: false, error: "Request payload is too large." },
        413,
        rateLimitHeaders
      );
    }

    let payload;
    try {
      payload = JSON.parse(rawText);
    } catch {
      return jsonResponse(
        { ok: false, error: "Invalid request payload." },
        400,
        rateLimitHeaders
      );
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return jsonResponse(
        { ok: false, error: "Invalid request payload." },
        400,
        rateLimitHeaders
      );
    }

    // Honeypot check
    if (typeof payload.website === "string" && payload.website.trim() !== "") {
      return jsonResponse(
        { ok: false, error: "Unable to verify submission." },
        400,
        rateLimitHeaders
      );
    }

    // Time-based bot check
    const loadedAt = Number(payload.loadedAt);
    const elapsed = Date.now() - loadedAt;
    if (
      !Number.isFinite(loadedAt) ||
      elapsed < MIN_HUMAN_SUBMIT_MS ||
      elapsed > MAX_FORM_AGE_MS
    ) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Please take a moment to review your details and submit again.",
        },
        400,
        rateLimitHeaders
      );
    }

    // Optional Turnstile / hCaptcha check
    const captchaOk = await verifyCaptcha(payload.captchaToken, ip);
    if (!captchaOk) {
      return jsonResponse(
        {
          ok: false,
          error: "Security verification failed. Please complete the check and try again.",
        },
        400,
        rateLimitHeaders
      );
    }

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path?.[0];
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      return jsonResponse(
        {
          ok: false,
          error: "Please check the highlighted fields and try again.",
          fieldErrors,
        },
        400,
        rateLimitHeaders
      );
    }

    await sendContactEmail(parsed.data);

    console.info(
      JSON.stringify({
        event: "contact_enquiry_submitted",
        enquiryType: parsed.data.enquiryType,
        hasCompany: Boolean(parsed.data.company),
        timestamp: new Date().toISOString(),
      })
    );

    return jsonResponse(
      {
        ok: true,
        message:
          "Thank you. Your enquiry has been received and our engineering team will review it shortly.",
      },
      200,
      rateLimitHeaders
    );
  } catch (err) {
    const code = err?.code === "MAIL_NOT_CONFIGURED" ? "MAIL_NOT_CONFIGURED" : "INTERNAL_ERROR";
    console.error(
      JSON.stringify({
        event: "contact_enquiry_error",
        code,
        timestamp: new Date().toISOString(),
      })
    );

    if (code === "MAIL_NOT_CONFIGURED") {
      return jsonResponse(
        {
          ok: false,
          error:
            "Enquiry email delivery is not configured yet. Please configure RESEND_API_KEY or SMTP settings.",
        },
        503
      );
    }

    return jsonResponse(
      {
        ok: false,
        error:
          "Unable to send your enquiry right now. Please try again in a few minutes.",
      },
      500
    );
  }
}
