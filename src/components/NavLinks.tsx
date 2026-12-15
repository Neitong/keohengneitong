"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const khmerLabels: Record<string, string> = {
  "/": "ទំព័រដើម",
  "/projects": "គម្រោង",
  "/blog": "ប្លុក",
  "/contact": "ទំនាក់ទំនង",
};

interface NavLinksProps {
  links: { name: string; href: string; title: string }[];
}

export default function NavLinks({ links }: NavLinksProps) {
  const pathname = usePathname();
  const { language, t } = useLanguage();

  return (
    <ul className="flex flex-wrap items-center justify-center gap-0.5">
      {links.map(({ name, href, title }) => {
        const isCurrentPage = pathname === href;
        const isActive =
          isCurrentPage || (href !== "/" && pathname.startsWith(`${href}/`));
        const khmerLabel = language === "km" ? khmerLabels[href] : undefined;

        return (
          <li key={href}>
            <Link
              href={href}
              title={t(title, khmerLabels[href] ?? title)}
              lang={khmerLabel ? "km" : undefined}
              aria-current={
                isCurrentPage ? "page" : isActive ? "location" : undefined
              }
              className={cn(
                "relative flex h-9 items-center whitespace-nowrap rounded-full border border-transparent px-2 text-sm font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-[359px]:px-1.5 max-[359px]:text-[13px] sm:px-3",
                isActive
                  ? "border-border bg-muted text-foreground dark:border-white/[0.12] dark:bg-white/[0.07]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {khmerLabel ?? name}
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-blue-500"
                />
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
