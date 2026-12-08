"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "km";

const STORAGE_KEY = "language";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
}>({ language: "en", setLanguage: () => {} });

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

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies until the page is reloaded
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
