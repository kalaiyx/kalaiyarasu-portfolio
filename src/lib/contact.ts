import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(100, "Keep the name under 100 characters"),
  email: z.string().trim().email("Please enter a valid email").max(255, "That email is too long"),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message")
    .max(1000, "Keep the message under 1000 characters"),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Builds the link that opens the visitor's email app with their message filled in. */
export function buildMailto(to: string, input: ContactInput): string {
  const subject = `Portfolio enquiry from ${input.name}`;
  const body = `${input.message}\n\n${input.name}\n${input.email}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
