import Image from "next/image";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";

import routesData from "@/data/routes.json";

const navLinks = routesData.routes
  .filter((route) => route.showInNav)
  .map((route) => ({
    name: route.name,
    href: route.path,
    title: route.description,
  }));

export default function Header() {
  return (
    <header className="pointer-events-none sticky top-0 z-50 mx-auto w-full max-w-5xl px-3 py-2 sm:px-6 sm:py-4">
      {/* Blur only for mouse devices: redrawing it on every scroll frame is costly on phone GPUs */}
      <div className="pointer-events-auto grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 rounded-[28px] border border-border bg-background px-2.5 py-1.5 shadow-sm sm:grid-cols-[1fr_auto_auto] sm:rounded-full sm:py-2 md:grid-cols-[1fr_auto_1fr] md:pl-5 md:pr-2.5 dark:border-white/[0.12] dark:bg-[#121217] [@media(hover:hover)]:bg-background/85 [@media(hover:hover)]:shadow-[0_8px_32px_-20px_rgba(15,23,42,0.4)] [@media(hover:hover)]:backdrop-blur-xl [@media(hover:hover)]:dark:bg-[#121217]/85 [@media(hover:hover)]:dark:shadow-[0_8px_32px_-16px_rgba(0,0,0,0.7)]">
        <Link
          href="/"
          className="flex min-h-10 items-center gap-2.5 justify-self-start rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src="/new-img/tong3.webp"
            alt=""
            width={40}
            height={40}
            className="size-8 rounded-full border border-border object-cover object-[50%_21%] sm:size-9"
          />
          <span className="text-lg font-bold leading-none tracking-tight sm:text-xl">
            Neitong
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="order-last col-span-2 border-t border-border pt-1 sm:order-none sm:col-span-1 sm:border-t-0 sm:pt-0 dark:border-white/[0.12]"
        >
          <NavLinks links={navLinks} />
        </nav>

        <div className="flex items-center gap-1.5 justify-self-end">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
