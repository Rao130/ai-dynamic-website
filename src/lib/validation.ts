import { z } from "zod";

/**
 * Contact form schema — enforced both client-side (instant feedback) and
 * server-side in the API route (never trust the client). Field limits are
 * intentionally tight to reduce spam/abuse payload size.
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(80, "Name is too long")
    .regex(/^[a-zA-Z\s'-]+$/, "Name contains invalid characters"),
  email: z
    .string()
    .trim()
    .min(5, "Please enter a valid email")
    .max(120, "Email is too long")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long")
    .regex(/^[0-9+\-()\s]*$/, "Phone number contains invalid characters")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message is too long (2000 character max)"),
  industryId: z.string().trim().min(1).max(50),
  /** Honeypot field — real users never fill this in; bots often do. */
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/**
 * Chat widget message schema — deliberately small max length to bound
 * cost/abuse if this is later wired to a real LLM completion endpoint.
 */
export const chatMessageSchema = z.object({
  message: z.string().trim().min(1).max(500),
  industryId: z.string().trim().min(1).max(50),
});

export type ChatMessageValues = z.infer<typeof chatMessageSchema>;
