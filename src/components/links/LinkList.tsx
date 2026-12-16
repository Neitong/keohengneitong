"use client";

import Icon, { type IconName } from "@/components/Icon";
import { useLanguage } from "@/contexts/LanguageContext";
import { openShareMenu } from "@/lib/share";
import { EllipsisVertical } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import styles from "./links.module.css";

interface PageLink {
  name: string;
  nameKm?: string;
  href: string;
  icon: IconName;
}

export default function LinkList({ links }: { links: PageLink[] }) {
  const { t } = useLanguage();
  const menu = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<PageLink | null>(null);

  const label = (link: PageLink) => t(link.name, link.nameKm ?? link.name);

  // An email address is more useful to copy without its mailto: prefix
  const isEmail = selected?.href.startsWith("mailto:") ?? false;
  const address = () => {
    if (!selected) return "";
    return isEmail
      ? selected.href.replace("mailto:", "")
      : new URL(selected.href, window.location.origin).href;
  };

  const copy = async () => {
    menu.current?.close();
    try {
      await navigator.clipboard.writeText(address());
      toast.success(
        isEmail
          ? t("Email address copied", "បានចម្លងអាសយដ្ឋានអ៊ីមែល")
          : t("Link copied", "បានចម្លងតំណ"),
      );
    } catch {
      toast.error(t("Could not copy", "មិនអាចចម្លងបានទេ"));
    }
  };

  const share = async () => {
    const result = await openShareMenu(
      isEmail
        ? { text: address() }
        : { title: `Neitong | ${selected?.name}`, url: address() },
    );
    if (result === "unsupported") await copy();
    else menu.current?.close();
  };

  return (
    <>
      <ul className={styles.list}>
        {links.map((link, i) => (
          <li key={link.href} style={{ animationDelay: `${i * 50}ms` }}>
            {/* Plain anchors, because this page is opened inside other apps */}
            <a
              href={link.href}
              className={styles.link}
              {...(link.href.startsWith("http") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              <Icon
                name={link.icon}
                aria-hidden="true"
                className={styles.icon}
              />
              {label(link)}
            </a>
            <button
              type="button"
              className={styles.more}
              aria-haspopup="dialog"
              aria-label={t(
                `More options for ${link.name}`,
                `ជម្រើសសម្រាប់ ${link.nameKm ?? link.name}`,
              )}
              onClick={() => {
                setSelected(link);
                menu.current?.showModal();
              }}
            >
              <EllipsisVertical aria-hidden="true" className="size-5" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={menu}
        className={styles.menu}
        aria-labelledby="link-menu-title"
        onClick={(event) => {
          // Only the area outside the panel belongs to the dialog itself
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div>
          <h2 id="link-menu-title">{selected && label(selected)}</h2>
          <button type="button" onClick={copy}>
            {isEmail
              ? t("Copy email address", "ចម្លងអាសយដ្ឋានអ៊ីមែល")
              : t("Copy link", "ចម្លងតំណ")}
          </button>
          <button type="button" onClick={share}>
            {t("Share", "ចែករំលែក")}
          </button>
          <button type="button" onClick={() => menu.current?.close()}>
            {t("Close", "បិទ")}
          </button>
        </div>
      </dialog>
    </>
  );
}
