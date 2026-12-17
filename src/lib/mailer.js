import nodemailer from "nodemailer";
import { escapeHtml } from "./contact-schema";

function buildEmailContent(enquiry) {
  const subject = `[VeVuild Enquiry] ${enquiry.enquiryType} — ${enquiry.name}`.slice(0, 180);

  const text = [
    "New Project Enquiry — VeVuild",
    "------------------------------------------",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Company: ${enquiry.company || "Not provided"}`,
    `Area of interest: ${enquiry.enquiryType}`,
    `Engagement model: ${enquiry.engagementModel || "Not specified"}`,
    `Project stage: ${enquiry.projectStage || "Not specified"}`,
    "",
    "Requirement:",
    enquiry.message,
  ].join("\n");

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:640px;color:#0a0a0a;line-height:1.5">
      <h2 style="margin:0 0 16px;border-bottom:2px solid #FF7900;padding-bottom:8px;">
        New Project Enquiry — VeVuild
      </h2>
      <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
        <tr><td style="padding:6px 0;font-weight:700;width:180px;">Name</td><td>${escapeHtml(enquiry.name)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:700;">Work email</td><td>${escapeHtml(enquiry.email)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:700;">Company</td><td>${escapeHtml(enquiry.company || "Not provided")}</td></tr>
        <tr><td style="padding:6px 0;font-weight:700;">Area of interest</td><td>${escapeHtml(enquiry.enquiryType)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:700;">Engagement model</td><td>${escapeHtml(enquiry.engagementModel || "Not specified")}</td></tr>
        <tr><td style="padding:6px 0;font-weight:700;">Project stage</td><td>${escapeHtml(enquiry.projectStage || "Not specified")}</td></tr>
      </table>
      <h3 style="margin:0 0 8px;">Requirement</h3>
      <pre style="white-space:pre-wrap;background:#f4f4f6;padding:14px;border-left:3px solid #FF7900;font-family:inherit;">${escapeHtml(enquiry.message)}</pre>
    </div>
  `.trim();

  return { subject, text, html };
}

export async function sendContactEmail(enquiry) {
  const to = process.env.CONTACT_TO_EMAIL || "contact@vevuild.com";
  const from = process.env.CONTACT_FROM_EMAIL || "noreply@vevuild.com";
  const { subject, text, html } = buildEmailContent(enquiry);

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: enquiry.email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      throw new Error("Email provider returned an error");
    }

    return { provider: "resend", delivered: true };
  }

  const smtpHost = process.env.SMTP_HOST;
  if (smtpHost) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASS
          ? {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            }
          : undefined,
      connectionTimeout: 6000,
      socketTimeout: 8000,
    });

    await transporter.sendMail({
      from,
      to,
      replyTo: enquiry.email,
      subject,
      text,
      html,
    });

    return { provider: "smtp", delivered: true };
  }

  // No mail transport configured: allow clean non-secret mock in non-production, fail closed in production
  if (process.env.NODE_ENV !== "production") {
    return { provider: "dev-noop", delivered: false };
  }

  const error = new Error("MAIL_NOT_CONFIGURED");
  error.code = "MAIL_NOT_CONFIGURED";
  throw error;
}
