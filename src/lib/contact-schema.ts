import { z } from "zod";

// Where messages from the contact form are delivered
export const CONTACT_EMAIL = "keohengneitong@gmail.com";

// Kept apart from schemas.ts so the browser form does not pull in the other
// data schemas (saves about 1 kB on /contact)
export const ContactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Name is required." })
    .min(2, { message: "Must be at least 2 characters." }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Email is required." })
    .email("Invalid email."),
  message: z.string().trim().min(1, { message: "Message is required." }),
});
