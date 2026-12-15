"use client";

import type { Project, ProjectColor } from "@/lib/schemas";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import T from "../T";

interface Point {
  x: number;
  y: number;
}

interface Transition {
  open: (project: Project, from: Point, replace?: boolean) => void;
  close: (project: Project) => void;
}

const TransitionContext = createContext<Transition>({
  open: () => {},
  close: () => {},
});
export const useProjectTransition = () => useContext(TransitionContext);

const FLOOD_MS = 650;
const EASING = "cubic-bezier(0.65, 0, 0.2, 1)";
// If a page still hasn't arrived, let the browser load it the ordinary way
const GIVE_UP_MS = 10_000;

const css = ([h, s, l]: ProjectColor["background"]) => `hsl(${h} ${s}% ${l}%)`;

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Browsers pause animations in hidden tabs, so never wait on one alone
const finished = (animation: Animation, ms: number) =>
  Promise.race([
    animation.finished.catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, ms + 300)),
  ]);

const circle = (radius: number, { x, y }: Point) =>
  `circle(${radius}px at ${x}px ${y}px)`;

// Distance to the furthest corner, so the circle always covers the screen
const coverRadius = ({ x, y }: Point) =>
  Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

// Lives in the root layout so the flood survives the page change under it.
// The flood ends on the project page's own background, which hides the swap.
export default function ProjectTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const accentRef = useRef<HTMLDivElement>(null);
  const floodRef = useRef<HTMLDivElement>(null);
  const closingSlug = useRef<string | null>(null);
  // Raised whenever a transition starts or ends, so stale steps can tell
  const run = useRef(0);
  const busy = useRef(false);
  const giveUp = useRef<ReturnType<typeof setTimeout>>();
  // True while the previous history entry is the page the project opened from
  const canGoBack = useRef(false);
  const openedFrom = useRef("/projects");

  const clear = useCallback(() => {
    clearTimeout(giveUp.current);
    run.current++;
    busy.current = false;
    closingSlug.current = null;
    for (const layer of [accentRef.current, floodRef.current]) {
      if (!layer) continue;
      layer.getAnimations().forEach((animation) => animation.cancel());
      layer.style.display = "none";
      layer.style.pointerEvents = "";
    }
  }, []);

  const start = useCallback(
    (href: string) => {
      clear();
      busy.current = true;
      giveUp.current = setTimeout(
        () => window.location.assign(href),
        GIVE_UP_MS,
      );
      return run.current;
    },
    [clear],
  );

  const open = useCallback<Transition["open"]>(
    async (project, from, replace) => {
      if (busy.current) return;
      const href = `/projects/${project.slug}`;
      const go = () => {
        if (replace) {
          router.replace(href);
        } else {
          canGoBack.current = true;
          openedFrom.current = window.location.pathname;
          router.push(href);
        }
      };
      const accent = accentRef.current;
      const flood = floodRef.current;
      if (reducedMotion() || !accent || !flood) return go();

      const id = start(href);
      const frames = {
        clipPath: [circle(0, from), circle(coverRadius(from), from)],
      };
      const timing = {
        duration: FLOOD_MS,
        easing: EASING,
        fill: "both",
      } as const;
      accent.style.background = css(project.color.accent);
      flood.style.background = css(project.color.background);
      accent.style.display = flood.style.display = "block";
      accent.animate(frames, timing);
      await finished(
        flood.animate(frames, { ...timing, delay: 130 }),
        FLOOD_MS + 130,
      );
      if (id === run.current) go();
    },
    [router, start],
  );

  const close = useCallback<Transition["close"]>(
    async (project) => {
      if (busy.current) return;
      const go = () => {
        if (canGoBack.current) router.back();
        else router.push("/projects");
      };
      const flood = floodRef.current;
      if (reducedMotion() || !flood) return go();

      const id = start(canGoBack.current ? openedFrom.current : "/projects");
      flood.style.background = css(project.color.background);
      flood.style.display = "block";
      await finished(
        flood.animate({ opacity: [0, 1] }, { duration: 200, fill: "both" }),
        200,
      );
      if (id !== run.current) return;
      closingSlug.current = project.slug;
      go();
    },
    [router, start],
  );

  // After the browser's own back or forward, the previous page is unknown
  useEffect(() => {
    const forget = () => {
      canGoBack.current = false;
    };
    window.addEventListener("popstate", forget);
    return () => window.removeEventListener("popstate", forget);
  }, []);

  // Coming back to a page the browser kept frozen mid-transition
  useEffect(() => {
    const thaw = (event: PageTransitionEvent) => {
      if (event.persisted) clear();
    };
    window.addEventListener("pageshow", thaw);
    return () => window.removeEventListener("pageshow", thaw);
  }, [clear]);

  // The new page is in place
  useEffect(() => {
    const slug = closingSlug.current;
    const flood = floodRef.current;
    if (!slug || !flood) {
      clear();
      return;
    }

    // From here another project can be opened, which cuts this short
    clearTimeout(giveUp.current);
    busy.current = false;

    // Wait for the scroll position to be restored, then shrink into the card
    const id = run.current;
    const timer = setTimeout(async () => {
      if (id !== run.current) return;
      const card = document.querySelector(`[data-project-card="${slug}"]`);
      const rect = card?.getBoundingClientRect();
      const to = {
        x: rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
        y: rect ? rect.top + rect.height / 3 : window.innerHeight / 2,
      };
      card?.querySelector("a")?.focus({ preventScroll: true });
      // Clicks go straight through to the page it is uncovering
      flood.style.pointerEvents = "none";
      await finished(
        flood.animate(
          { clipPath: [circle(coverRadius(to), to), circle(0, to)] },
          { duration: FLOOD_MS, easing: EASING, fill: "both" },
        ),
        FLOOD_MS,
      );
      if (id === run.current) clear();
    }, 60);
    return () => clearTimeout(timer);
  }, [pathname, clear]);

  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <TransitionContext.Provider value={value}>
      {children}
      {/* Under the header (z-50), over everything else */}
      <div ref={accentRef} aria-hidden className="fixed inset-0 z-40 hidden" />
      <div ref={floodRef} className="fixed inset-0 z-40 hidden">
        {/* Only seen when the page takes longer than the flood */}
        <div
          role="status"
          className="flex h-full flex-col items-center justify-center gap-4 text-sm text-white duration-300 animate-in fade-in fill-mode-both [animation-delay:1100ms]"
        >
          <span
            aria-hidden
            className="size-8 animate-spin rounded-full border-2 border-white/30 border-t-white"
          />
          <T en="Loading…" km="កំពុងផ្ទុក…" />
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
