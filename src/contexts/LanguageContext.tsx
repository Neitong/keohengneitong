"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "km";

const STORAGE_KEY = "language";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (en: string, km: string) => string;
}>({ language: "en", setLanguage: () => {}, t: (en) => en });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  // Read after mount so the first client render matches the server HTML
  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "km") setLanguageState("km");
    } catch {
      // Storage can be blocked; keep the default
    }
  }, []);

  // Screen readers and the Khmer fonts both key off <html lang>
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (en: string, km: string) => (language === "km" ? km : en);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies until the page is reloaded
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
