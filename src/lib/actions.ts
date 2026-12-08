"use server";

import { Resend } from "resend";
import { z } from "zod";
import { ContactFormSchema } from "./contact-schema";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return null;
  }

  return new Resend(apiKey);
}

type ContactFormInputs = z.infer<typeof ContactFormSchema>;

export async function sendEmail(data: ContactFormInputs) {
  const result = ContactFormSchema.safeParse(data);

  if (result.error) {
    return { error: result.error.format() };
  }

  try {
    const resend = getResendClient();
    const from = process.env.RESEND_FROM ?? "onboarding@resend.dev";
    const isTestSender = from.trim().toLowerCase() === "onboarding@resend.dev";
    const to =
      process.env.RESEND_TO ??
      (isTestSender
        ? "hengneitong.keo@student.cadt.edu.kh"
        : "keohengneitong@gmail.com");

    if (!resend) {
      console.error("RESEND_API_KEY is missing. Unable to send contact email.");
      return { error: "Email service is not configured." };
    }

    const { name, email, message } = result.data;
    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo: [email],
      // Resend test sender can only deliver to your own address.
      cc: isTestSender ? undefined : [email],
      subject: `New message from ${name}!`,
      text: `Name:\n${name}\n\nEmail:\n${email}\n\nMessage:\n${message}`,
    });

    if (!data || error) {
      const message = error?.message ?? "Failed to send email.";
      console.error(message);
      return { error: message };
    }

    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to send email.";
    console.error(message);
    return { error: message };
  }
}
