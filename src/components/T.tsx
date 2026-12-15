"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import type { ReactNode } from "react";

interface Props {
  en: ReactNode;
  // Falls back to English while a translation is missing
  km?: ReactNode;
}

// Shows the text for the chosen language. Works inside server components, so
// pages stay static; for attributes and toasts use t() from useLanguage.
export default function T({ en, km }: Props) {
  const { language } = useLanguage();
  return <>{language === "km" ? (km ?? en) : en}</>;
}
