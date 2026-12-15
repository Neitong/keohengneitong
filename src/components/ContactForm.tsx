"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { sendEmail } from "@/lib/actions";
import { CONTACT_EMAIL, ContactFormSchema } from "@/lib/contact-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { PaperPlaneIcon, ReloadIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/AlertDialog";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Textarea } from "./ui/Textarea";

// Keyed by the messages in contact-schema.ts
const khmerErrors: Record<string, string> = {
  "Name is required.": "សូមបញ្ចូលឈ្មោះ។",
  "Must be at least 2 characters.": "ត្រូវមានយ៉ាងតិច ២ តួអក្សរ។",
  "Email is required.": "សូមបញ្ចូលអ៊ីមែល។",
  "Invalid email.": "អ៊ីមែលមិនត្រឹមត្រូវ។",
  "Message is required.": "សូមសរសេរសារ។",
};

type Inputs = z.infer<typeof ContactFormSchema>;

// Opens the visitor's own email app with the message already written
const mailtoLink = ({ name, message }: Inputs) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `New message from ${name}`,
  )}&body=${encodeURIComponent(message)}`;

export default function ContactForm() {
  const { t } = useLanguage();

  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [formData, setFormData] = useState<Inputs | null>(null);
  const [isSending, setIsSending] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const fieldProps = (name: keyof Inputs) => ({
    id: name,
    "aria-required": true,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  const errorFor = (name: keyof Inputs) => {
    const message = errors[name]?.message;
    return message && t(message, khmerErrors[message] ?? message);
  };

  const handleFormSubmit: SubmitHandler<Inputs> = async (data) => {
    const formElement = document.querySelector("form");
    const honeypot = formElement?.querySelector(
      'input[name="website"]',
    ) as HTMLInputElement;

    if (honeypot?.value) {
      toast.error(
        t(
          "Something went wrong. Please try again.",
          "មានបញ្ហាកើតឡើង។ សូមព្យាយាមម្តងទៀត។",
        ),
      );
      return;
    }

    setFormData(data);
    setShowConfirmDialog(true);
  };

  const processForm = async () => {
    if (!formData || isSending) return;

    setShowConfirmDialog(false);
    setIsSending(true);
    // A lost connection rejects instead of returning an error
    const sent = await sendEmail(formData).then(
      (result) => !result.error,
      () => false,
    );
    setIsSending(false);

    if (!sent) {
      // The form keeps its text, so nothing has to be typed again
      toast.error(
        t("Your message could not be sent.", "មិនអាចផ្ញើសាររបស់អ្នកបានទេ។"),
        {
          duration: 15_000,
          action: {
            label: t("Email me instead", "ផ្ញើតាមអ៊ីមែល"),
            onClick: () => {
              window.location.href = mailtoLink(formData);
            },
          },
        },
      );
      return;
    }

    toast.success(t("Message sent successfully!", "បានផ្ញើសារដោយជោគជ័យ!"));
    reset();
    setFormData(null);
  };

  return (
    <>
      <p className="text-pretty text-sm text-muted-foreground">
        {t("Write to me here, or email", "សរសេរមកខ្ញុំនៅទីនេះ ឬផ្ញើអ៊ីមែលទៅ")}{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="link font-semibold">
          {CONTACT_EMAIL}
        </a>
      </p>

      <form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
        {/* Honeypot */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          className="pointer-events-none absolute -left-[9999px] opacity-0"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field
            name="name"
            label={t("Name", "ឈ្មោះ")}
            error={errorFor("name")}
          >
            <Input type="text" autoComplete="name" {...fieldProps("name")} />
          </Field>

          <Field
            name="email"
            label={t("Email", "អ៊ីមែល")}
            error={errorFor("email")}
          >
            <Input type="email" autoComplete="email" {...fieldProps("email")} />
          </Field>

          <Field
            name="message"
            label={t("Message", "សារ")}
            error={errorFor("message")}
            className="sm:col-span-2"
          >
            <Textarea
              rows={5}
              placeholder={t(
                "Drop a note with any website feedback or career opportunities, or just say hi. Where are you from? 😊",
                "ទុកសារអំពីមតិលើគេហទំព័រ ឬឱកាសការងារ ឬគ្រាន់តែសួស្តីក៏បាន។ តើអ្នកមកពីណា? 😊",
              )}
              className="resize-none"
              {...fieldProps("message")}
            />
          </Field>
        </div>

        <div className="mt-6">
          <Button
            type="submit"
            disabled={isSending}
            className="w-full disabled:opacity-50"
          >
            {isSending ? (
              <>
                <span>{t("Sending...", "កំពុងផ្ញើ...")}</span>
                <ReloadIcon className="ml-2 animate-spin" />
              </>
            ) : (
              <>
                <span>{t("Send Message", "ផ្ញើសារ")}</span>
                <PaperPlaneIcon className="ml-2" />
              </>
            )}
          </Button>
          <p className="mt-4 text-xs text-muted-foreground">
            {t(
              "By submitting this form, I agree to the",
              "ដោយផ្ញើទម្រង់នេះ ខ្ញុំយល់ព្រមតាម",
            )}{" "}
            <Link href="/privacy" className="link font-semibold">
              {t("privacy policy.", "គោលការណ៍ឯកជនភាព។")}
            </Link>
          </p>
        </div>
      </form>

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("Just a quick check! 🤔", "សូមពិនិត្យបន្តិច! 🤔")}
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div>
                <p>
                  {t(
                    "Hey! Remember to use a real email so I can reply to you personally.",
                    "សូមប្រើអ៊ីមែលពិតប្រាកដ ដើម្បីឱ្យខ្ញុំអាចឆ្លើយតបទៅអ្នកផ្ទាល់។",
                  )}
                </p>
                <p className="mt-4 font-medium">
                  {t("I'll be sending my reply to:", "ខ្ញុំនឹងឆ្លើយតបទៅកាន់៖")}{" "}
                  <span className="text-foreground">{formData?.email}</span>
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              {t("Let me fix that", "ខ្ញុំសូមកែ")}
            </AlertDialogCancel>
            <AlertDialogAction onClick={processForm}>
              <span>{t("Send", "ផ្ញើ")}</span>
              <PaperPlaneIcon className="ml-2 h-4 w-4" />
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

interface FieldProps {
  name: keyof Inputs;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

function Field({ name, label, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}{" "}
        <span aria-hidden className="text-rose-400">
          *
        </span>
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="input-error">
          {error}
        </p>
      )}
    </div>
  );
}
