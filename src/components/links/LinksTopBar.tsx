"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { openShareMenu } from "@/lib/share";
import { Share2 } from "lucide-react";
import { toast } from "sonner";
import styles from "./links.module.css";

export default function LinksTopBar() {
  const { language, setLanguage, t } = useLanguage();
  const isKhmer = language === "km";

  const share = async () => {
    const url = window.location.origin + window.location.pathname;
    const result = await openShareMenu({ title: document.title, url });
    if (result !== "unsupported") return;

    try {
      await navigator.clipboard.writeText(url);
      toast.success(t("Link copied", "បានចម្លងតំណ"));
    } catch {
      toast.error(t("Could not copy the link", "មិនអាចចម្លងតំណបានទេ"));
    }
  };

  return (
    <div className={styles.topBar}>
      {/* A full page load, so the portfolio opens with its loading screen */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/"
        className={`${styles.chip} font-serif text-2xl leading-none`}
        aria-label={t("My portfolio", "ផតហ្វូលីយ៉ូរបស់ខ្ញុំ")}
      >
        N
      </a>
      <div className="flex gap-2">
        <button
          type="button"
          lang={isKhmer ? "en" : "km"}
          aria-label={isKhmer ? "Switch to English" : "ប្តូរទៅភាសាខ្មែរ"}
          onClick={() => setLanguage(isKhmer ? "en" : "km")}
          className={`${styles.chip} px-3 text-sm font-semibold`}
        >
          {isKhmer ? "EN" : "ខ្មែរ"}
        </button>
        <button
          type="button"
          aria-label={t("Share this page", "ចែករំលែកទំព័រនេះ")}
          onClick={share}
          className={styles.chip}
        >
          <Share2 aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
