import { z } from "zod";
import {
  ENGAGEMENT_MODELS,
  ENQUIRY_TYPES,
  PROJECT_STAGES,
} from "./contact-options";

export { ENGAGEMENT_MODELS, ENQUIRY_TYPES, PROJECT_STAGES };

const ENGAGEMENT_VALUES = ENGAGEMENT_MODELS.map((m) => m.value);

export function sanitizePlainText(value, { multiline = false } = {}) {
  if (typeof value !== "string") return "";
  let cleaned = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  if (!multiline) {
    cleaned = cleaned.replace(/[\r\n]+/g, " ");
  } else {
    cleaned = cleaned.replace(/\r\n/g, "\n");
  }
  return cleaned.trim();
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const contactSchema = z.object({
  name: z
    .string()
    .transform((v) => sanitizePlainText(v))
    .pipe(
      z
        .string()
        .min(2, "Please enter your name (at least 2 characters).")
        .max(100, "Name must be 100 characters or fewer.")
    ),
  email: z
    .string()
    .transform((v) => sanitizePlainText(v).toLowerCase())
    .pipe(
      z
        .string()
        .email("Please enter a valid work email address.")
        .max(150, "Email must be 150 characters or fewer.")
    ),
  company: z
    .string()
    .optional()
    .default("")
    .transform((v) => sanitizePlainText(v))
    .pipe(z.string().max(120, "Company name must be 120 characters or fewer.")),
  enquiryType: z.enum(ENQUIRY_TYPES, {
    error: "Please select a valid area of interest.",
  }),
  engagementModel: z
    .union([z.literal(""), z.enum(ENGAGEMENT_VALUES)])
    .optional()
    .default(""),
  projectStage: z
    .union([z.literal(""), z.enum(PROJECT_STAGES)])
    .optional()
    .default(""),
  message: z
    .string()
    .transform((v) => sanitizePlainText(v, { multiline: true }))
    .pipe(
      z
        .string()
        .min(10, "Please tell us a bit more about your requirement (at least 10 characters).")
        .max(3000, "Message must be 3000 characters or fewer.")
    ),
});
