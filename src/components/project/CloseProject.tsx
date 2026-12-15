"use client";

import T from "@/components/T";
import type { Project } from "@/lib/schemas";
import { XIcon } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { isPlainClick } from "./ProjectLink";
import { useProjectTransition } from "./ProjectTransition";

// Always on screen; Escape does the same
export default function CloseProject({ project }: { project: Project }) {
  const { close } = useProjectTransition();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) close(project);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, project]);

  return (
    <Link
      href="/projects"
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        event.preventDefault();
        close(project);
      }}
      className="fixed right-3 top-[6.75rem] z-30 flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-gray-950 shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:right-6 sm:top-[5.75rem] xl:top-[1.4rem]"
    >
      <XIcon className="size-4" aria-hidden />
      <T en="Close" km="បិទ" />
    </Link>
  );
}
