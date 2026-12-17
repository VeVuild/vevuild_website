"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import {
  ENGAGEMENT_MODELS,
  ENQUIRY_TYPES,
  PROJECT_STAGES,
} from "../../lib/contact-options";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const HCAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY || "";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [captchaToken, setCaptchaToken] = useState("");
  const loadedAtRef = useRef(0);
  const formRef = useRef(null);
  const captchaContainerRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const renderTurnstile = () => {
    if (!TURNSTILE_SITE_KEY || !captchaContainerRef.current || !window.turnstile) {
      return;
    }
    if (widgetIdRef.current !== null) return;
    widgetIdRef.current = window.turnstile.render(captchaContainerRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "dark",
      callback: (token) => setCaptchaToken(token),
      "expired-callback": () => setCaptchaToken(""),
      "error-callback": () => setCaptchaToken(""),
    });
  };

  const renderHcaptcha = () => {
    if (!HCAPTCHA_SITE_KEY || !captchaContainerRef.current || !window.hcaptcha) {
      return;
    }
    if (widgetIdRef.current !== null) return;
    widgetIdRef.current = window.hcaptcha.render(captchaContainerRef.current, {
      sitekey: HCAPTCHA_SITE_KEY,
      theme: "dark",
      callback: (token) => setCaptchaToken(token),
      "expired-callback": () => setCaptchaToken(""),
      "error-callback": () => setCaptchaToken(""),
    });
  };

  const resetCaptcha = () => {
    setCaptchaToken("");
    if (widgetIdRef.current === null) return;
    if (TURNSTILE_SITE_KEY && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    } else if (HCAPTCHA_SITE_KEY && window.hcaptcha) {
      window.hcaptcha.reset(widgetIdRef.current);
    }
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      company: String(formData.get("company") || ""),
      enquiryType: String(formData.get("enquiryType") || ""),
      engagementModel: String(formData.get("engagementModel") || ""),
      projectStage: String(formData.get("projectStage") || ""),
      message: String(formData.get("message") || ""),
      website: String(formData.get("website") || ""),
      loadedAt: loadedAtRef.current || Date.now(),
      captchaToken,
    };

    setStatus("submitting");
    setFeedback("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.ok) {
        setStatus("error");
        setFieldErrors(data?.fieldErrors || {});
        setFeedback(
          data?.error ||
            "Unable to submit your enquiry right now. Please review your details and try again."
        );
        resetCaptcha();
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you. Your enquiry has been received and our engineering team will review it shortly."
      );
      form.reset();
      loadedAtRef.current = Date.now();
      resetCaptcha();
    } catch {
      setStatus("error");
      setFeedback(
        "A network error occurred while sending your enquiry. Please try again."
      );
      resetCaptcha();
    }
  }

  return (
    <>
      {TURNSTILE_SITE_KEY ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={renderTurnstile}
        />
      ) : null}

      {!TURNSTILE_SITE_KEY && HCAPTCHA_SITE_KEY ? (
        <Script
          src="https://js.hcaptcha.com/1/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={renderHcaptcha}
        />
      ) : null}

      <form
        ref={formRef}
        className="contact-v2-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="contact-v2-hp" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="contact-v2-fields">
          <div className="contact-v2-field">
            <label htmlFor="contact-name">Your name *</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
              aria-invalid={Boolean(fieldErrors.name)}
            />
            {fieldErrors.name ? (
              <span className="contact-v2-field-error">{fieldErrors.name}</span>
            ) : null}
          </div>

          <div className="contact-v2-field">
            <label htmlFor="contact-email">Work email *</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              maxLength={150}
              required
              aria-invalid={Boolean(fieldErrors.email)}
            />
            {fieldErrors.email ? (
              <span className="contact-v2-field-error">{fieldErrors.email}</span>
            ) : null}
          </div>

          <div className="contact-v2-field">
            <label htmlFor="contact-company">Company / Organisation</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              placeholder="Your company or organisation"
              autoComplete="organization"
              maxLength={120}
              aria-invalid={Boolean(fieldErrors.company)}
            />
            {fieldErrors.company ? (
              <span className="contact-v2-field-error">
                {fieldErrors.company}
              </span>
            ) : null}
          </div>

          <div className="contact-v2-field">
            <label htmlFor="contact-type">Area of interest *</label>
            <select
              id="contact-type"
              name="enquiryType"
              defaultValue=""
              required
              aria-invalid={Boolean(fieldErrors.enquiryType)}
            >
              <option value="" disabled>
                Select a service or area
              </option>
              {ENQUIRY_TYPES.map((type) => (
                <option value={type} key={type}>
                  {type}
                </option>
              ))}
            </select>
            {fieldErrors.enquiryType ? (
              <span className="contact-v2-field-error">
                {fieldErrors.enquiryType}
              </span>
            ) : null}
          </div>

          <div className="contact-v2-field">
            <label htmlFor="contact-engagement">
              Preferred engagement model <span>(Optional)</span>
            </label>
            <select
              id="contact-engagement"
              name="engagementModel"
              defaultValue=""
              aria-invalid={Boolean(fieldErrors.engagementModel)}
            >
              <option value="">Select an engagement model</option>
              {ENGAGEMENT_MODELS.map((model) => (
                <option value={model.value} key={model.value}>
                  {model.label}
                </option>
              ))}
            </select>
            {fieldErrors.engagementModel ? (
              <span className="contact-v2-field-error">
                {fieldErrors.engagementModel}
              </span>
            ) : null}
          </div>

          <div className="contact-v2-field">
            <label htmlFor="contact-stage">
              Project stage <span>(Optional)</span>
            </label>
            <select
              id="contact-stage"
              name="projectStage"
              defaultValue=""
              aria-invalid={Boolean(fieldErrors.projectStage)}
            >
              <option value="">Select your current stage</option>
              {PROJECT_STAGES.map((stage) => (
                <option value={stage} key={stage}>
                  {stage}
                </option>
              ))}
            </select>
            {fieldErrors.projectStage ? (
              <span className="contact-v2-field-error">
                {fieldErrors.projectStage}
              </span>
            ) : null}
          </div>

          <div className="contact-v2-field contact-v2-field-full">
            <label htmlFor="contact-message">
              Tell us about your requirement *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              placeholder="Describe your business objective, current challenge, required solution, or product idea."
              minLength={10}
              maxLength={3000}
              required
              aria-invalid={Boolean(fieldErrors.message)}
            />
            {fieldErrors.message ? (
              <span className="contact-v2-field-error">
                {fieldErrors.message}
              </span>
            ) : null}
            <span className="contact-v2-field-hint">
              You can include relevant requirements, existing systems, expected
              outcomes, and approximate timelines.
            </span>
          </div>
        </div>

        {TURNSTILE_SITE_KEY || HCAPTCHA_SITE_KEY ? (
          <div className="contact-v2-captcha" ref={captchaContainerRef} />
        ) : null}

        <div className="contact-v2-form-footer">
          <p>
            Your information is intended for enquiry handling. Please review our{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>

          <button
            type="submit"
            disabled={status === "submitting"}
            aria-busy={status === "submitting"}
            className="contact-v2-submit"
          >
            {status === "submitting" ? "Sending enquiry..." : "Send Enquiry"}
            <span aria-hidden="true">↗</span>
          </button>
        </div>

        <div
          className={`contact-v2-form-notice${
            status === "success"
              ? " is-success"
              : status === "error"
              ? " is-error"
              : ""
          }`}
          role="status"
          aria-live="polite"
        >
          <span className="contact-v2-notice-dot" />
          <span>
            {feedback ||
              "Enquiries are validated and protected against automated abuse. Our engineering team responds within two business days."}
          </span>
        </div>
      </form>
    </>
  );
}
