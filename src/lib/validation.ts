import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short message (at least 10 characters).")
    .max(2500, "Message must be 2,500 characters or fewer."),
  // Anti-spam honeypot (must stay empty)
  website: z.string().max(0).optional().default(""),
  // Timestamp rendered on the client to catch instant bot submissions
  renderedAt: z.number().int().positive().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function stripHeaderNewlines(input: string): string {
  return input.replace(/[\r\n]+/g, " ").trim();
}
