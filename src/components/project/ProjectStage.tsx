"use client";

import T from "@/components/T";
import type { Project } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import NextProject from "./NextProject";
import { AllProjects, ProjectLinks, Tags } from "./ProjectMeta";
import usePinned from "./usePinned";

interface Props {
  project: Project;
  next?: Project;
}

// Portrait screenshots, shown on one phone. On large screens scrolling steps
// through them; everywhere the list and swiping the phone do too.
export default function ProjectStage({ project, next }: Props) {
  const { description, descriptionKm, subtitle, screens = [] } = project;
  const title = project.title ?? project.name;
  const [h, s, l] = project.color.accent;
  const accent = `hsl(${h} ${s}% ${l}%)`;
  const pinned = usePinned();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const last = screens.length - 1;

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const section = sectionRef.current;
    if (!pinned || !section) return;
    const distance = section.offsetHeight - window.innerHeight;
    if (distance <= 0) return;
    const progress = (y - section.offsetTop) / distance;
    setActive(Math.round(Math.min(1, Math.max(0, progress)) * last));
  });

  const show = (index: number) => {
    const target = Math.min(last, Math.max(0, index));
    const section = sectionRef.current;
    if (!pinned || !section || last === 0) {
      setActive(target);
      return;
    }

    // Scrolling is what picks the screen, so move the page to match
    const distance = section.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: section.offsetTop + (distance * target) / last,
      behavior: "smooth",
    });
  };

  return (
    <>
      {project.image && (
        <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
          <div className="project-in absolute inset-0">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="50vw"
              className="scale-125 object-cover opacity-40 blur-xl"
            />
          </div>
        </div>
      )}

      <section
        ref={sectionRef}
        style={pinned ? { height: `calc(100vh + ${last * 55}vh)` } : undefined}
        className="relative lg:-mt-[5.625rem]"
      >
        <div
          className={cn(
            "mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-5 pb-16 pt-6 sm:px-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:pt-24",
            pinned && "sticky top-0 h-screen overflow-clip pb-6",
          )}
        >
          <div className="flex flex-col gap-5 short:gap-3 lg:justify-center">
            <div>
              <AllProjects />
              <h1 className="project-in mt-3 font-serif text-6xl leading-none lg:mt-2 lg:text-[min(5.75rem,11vh)] lg:leading-none">
                {title}
              </h1>
              {subtitle && (
                <p
                  lang="km"
                  className="project-in mt-1 text-2xl font-semibold leading-relaxed lg:text-3xl lg:leading-relaxed"
                  style={{ color: accent }}
                >
                  {subtitle}
                </p>
              )}
            </div>
            <p
              className="project-in text-pretty leading-relaxed text-muted-foreground"
              style={{ "--delay": "120ms" } as CSSProperties}
            >
              <T en={description} km={descriptionKm} />
            </p>
            <div
              className="project-in flex flex-col gap-5"
              style={{ "--delay": "200ms" } as CSSProperties}
            >
              <Tags project={project} />
              <ProjectLinks project={project} />
            </div>

            <ol
              className="project-in max-lg:hidden"
              style={{ "--delay": "280ms" } as CSSProperties}
            >
              {screens.map((screen, index) => (
                <li key={screen.image} className="border-b border-white/20">
                  <button
                    type="button"
                    onClick={() => show(index)}
                    aria-pressed={index === active}
                    className="w-full py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring short:py-1"
                  >
                    <span
                      className={cn(
                        "block text-lg font-semibold transition-colors",
                        index !== active &&
                          "text-muted-foreground hover:text-foreground",
                      )}
                      style={index === active ? { color: accent } : undefined}
                    >
                      <T en={screen.title} km={screen.titleKm} />
                    </span>
                    <span
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none",
                        index === active
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <span className="overflow-hidden text-sm leading-relaxed">
                        <T en={screen.description} km={screen.descriptionKm} />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex min-h-0 flex-col items-center justify-center gap-8">
            <div
              className="project-rise touch-pan-y"
              onPointerDown={(event) => {
                swipeStart.current = event.clientX;
              }}
              onPointerUp={(event) => {
                if (swipeStart.current === null) return;
                const moved = event.clientX - swipeStart.current;
                swipeStart.current = null;
                if (Math.abs(moved) > 40) show(active + (moved < 0 ? 1 : -1));
              }}
              onPointerCancel={() => {
                swipeStart.current = null;
              }}
            >
              <motion.div
                initial={false}
                animate={{
                  rotate: reducedMotion ? 0 : active % 2 === 0 ? -2.5 : 2.5,
                }}
                transition={{ type: "spring", stiffness: 60, damping: 12 }}
                className="relative aspect-[0.4842] h-[min(62vh,34rem)] select-none drop-shadow-2xl lg:h-[min(78vh,46rem)]"
              >
                {screens.map((screen, index) => (
                  <Image
                    key={screen.image}
                    src={screen.image}
                    alt={`${title}: ${screen.title}`}
                    aria-hidden={index !== active}
                    draggable={false}
                    fill
                    priority={index === 0}
                    loading={index === 0 ? undefined : "eager"}
                    // Already small WebP files; skips the optimizer's wait
                    unoptimized
                    className={cn(
                      "object-contain transition-opacity duration-500 motion-reduce:transition-none",
                      index === active ? "opacity-100" : "opacity-0",
                    )}
                  />
                ))}
              </motion.div>
            </div>

            {/* Phones and tablets: the list sits under the phone */}
            <div className="w-full lg:hidden">
              <div className="flex flex-wrap justify-center gap-2">
                {screens.map((screen, index) => (
                  <button
                    key={screen.image}
                    type="button"
                    onClick={() => show(index)}
                    aria-pressed={index === active}
                    className={cn(
                      "min-h-11 rounded-full border border-white/30 px-4 text-sm font-semibold transition-colors",
                      index === active && "border-transparent text-gray-950",
                    )}
                    style={
                      index === active ? { backgroundColor: accent } : undefined
                    }
                  >
                    <T en={screen.title} km={screen.titleKm} />
                  </button>
                ))}
              </div>
              {screens[active] && (
                <p className="mx-auto mt-4 min-h-14 max-w-md text-center leading-relaxed">
                  <T
                    en={screens[active].description}
                    km={screens[active].descriptionKm}
                  />
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {next && <NextProject project={next} className="lg:min-h-96" />}
    </>
  );
}
