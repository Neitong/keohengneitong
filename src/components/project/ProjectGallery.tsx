"use client";

import T from "@/components/T";
import type { Project, ProjectScreen } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import NextProject from "./NextProject";
import { AllProjects, ProjectLinks, Tags } from "./ProjectMeta";
import usePinned from "./usePinned";

interface Props {
  project: Project;
  next?: Project;
}

// Landscape screenshots. On large screens the page is held still and scrolling
// moves the gallery sideways; elsewhere it is a normal column.
export default function ProjectGallery({ project, next }: Props) {
  const { description, descriptionKm, screens = [] } = project;
  const title = project.title ?? project.name;
  const pinned = usePinned();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!pinned || !track) {
      setTravel(0);
      return;
    }

    const measure = () =>
      setTravel(
        Math.max(0, track.offsetWidth - document.documentElement.clientWidth),
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, [pinned]);

  // Worked out from the page scroll, because a target-based useScroll keeps
  // the section's height from before the travel was known
  const { scrollY } = useScroll();
  const moved = useTransform(() => {
    const top = sectionRef.current?.offsetTop ?? 0;
    return Math.min(travel, Math.max(0, scrollY.get() - top));
  });
  const x = useTransform(() => -moved.get());
  // The name drifts at half speed and slips behind the screenshots
  const titleX = useTransform(() => moved.get() * 0.5);
  const titleOpacity = useTransform(() => Math.max(0, 1 - moved.get() / 1500));
  const progress = useTransform(() => (travel ? moved.get() / travel : 0));

  return (
    <section
      ref={sectionRef}
      style={pinned ? { height: `calc(100vh + ${travel}px)` } : undefined}
      className="relative lg:-mt-[5.625rem]"
    >
      <div className={cn(pinned && "sticky top-0 h-screen overflow-clip")}>
        <motion.div
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className={cn(pinned && "flex h-full w-max")}
        >
          <header
            className={cn(
              "flex flex-col gap-8 px-5 pb-16 pt-6 sm:px-8 lg:min-h-screen lg:px-20 lg:pb-24 lg:pt-28",
              pinned && "w-screen shrink-0",
            )}
          >
            <div>
              <AllProjects />
            </div>
            <motion.h1
              aria-label={title}
              style={
                {
                  "--size": `${128 / Math.max(title.length, 5)}vw`,
                  ...(pinned && { x: titleX, opacity: titleOpacity }),
                } as CSSProperties
              }
              className="my-auto whitespace-nowrap font-serif text-[length:var(--size)] leading-none lg:text-[length:min(var(--size),38vh)]"
            >
              {Array.from(title).map((letter, index) => (
                <span
                  key={index}
                  aria-hidden
                  className="project-letter whitespace-pre"
                  style={{ "--delay": `${index * 60}ms` } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </motion.h1>
            <div
              className="project-in grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16"
              style={{ "--delay": "350ms" } as CSSProperties}
            >
              <div className="flex flex-col gap-6">
                <p className="max-w-2xl text-pretty text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
                  <T en={description} km={descriptionKm} />
                </p>
                <ProjectLinks project={project} />
              </div>
              <Tags project={project} />
            </div>
          </header>

          <ul
            className={cn(
              "relative z-10 flex",
              pinned
                ? "shrink-0 items-center gap-20 pr-24 pt-14"
                : "mx-auto max-w-5xl flex-col gap-14 px-5 pb-20 sm:px-8",
            )}
          >
            {screens.map((screen) => (
              <GalleryItem
                key={screen.image}
                screen={screen}
                projectTitle={title}
                pinned={pinned}
              />
            ))}
          </ul>

          {next && (
            <NextProject
              project={next}
              className={cn(pinned && "z-10 h-full w-[48vw] shrink-0 pb-24")}
            />
          )}
        </motion.div>

        {pinned && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-20 bottom-9 h-1 overflow-hidden rounded-full bg-white/25"
          >
            <motion.div
              style={{ scaleX: progress }}
              className="h-full origin-left bg-white"
            />
          </div>
        )}
      </div>
    </section>
  );
}

interface GalleryItemProps {
  screen: ProjectScreen;
  projectTitle: string;
  pinned: boolean;
}

function GalleryItem({ screen, projectTitle, pinned }: GalleryItemProps) {
  const ratio = screen.width / screen.height;
  // A phone screenshot among wide ones: its text sits beside it when pinned
  const isPortrait = ratio < 1;
  const beside = pinned && isPortrait;

  return (
    <li
      style={{ "--ratio": ratio } as CSSProperties}
      className={cn(
        pinned && "shrink-0",
        beside && "flex items-center gap-10",
        pinned &&
          !isPortrait &&
          "w-[min(64vw,calc((100vh-19rem)*var(--ratio)))]",
      )}
    >
      <Image
        src={screen.image}
        alt={`${projectTitle}: ${screen.title}`}
        width={screen.width}
        height={screen.height}
        sizes={isPortrait ? "360px" : "(max-width: 1023px) 100vw, 64vw"}
        loading={pinned ? "eager" : "lazy"}
        className={cn(
          "h-auto w-full rounded-lg bg-white/10 shadow-2xl lg:rounded-2xl",
          isPortrait && !pinned && "mx-auto max-w-72 rounded-3xl",
          beside && "w-[calc((100vh-14rem)*var(--ratio))] lg:rounded-3xl",
        )}
      />
      <div
        className={cn(
          "grid gap-1",
          beside
            ? "w-72 gap-3"
            : "mt-5 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-baseline lg:gap-6",
        )}
      >
        <h2 className="project-heading font-serif text-2xl leading-tight lg:text-3xl">
          <T en={screen.title} km={screen.titleKm} />
        </h2>
        <p className="text-pretty leading-relaxed text-muted-foreground">
          <T en={screen.description} km={screen.descriptionKm} />
        </p>
      </div>
    </li>
  );
}
