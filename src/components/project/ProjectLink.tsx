"use client";

import type { Project } from "@/lib/schemas";
import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useProjectTransition } from "./ProjectTransition";

// Clicks that should open a new tab or window are left to the browser
export const isPlainClick = (event: MouseEvent) =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;

type Props = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  project: Project;
};

// Opens a project with its colour flooding out from the click
export default function ProjectLink({ project, replace, ...props }: Props) {
  const { open } = useProjectTransition();

  return (
    <Link
      {...props}
      href={`/projects/${project.slug}`}
      replace={replace}
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        event.preventDefault();
        const rect = event.currentTarget.getBoundingClientRect();
        // Pressing Enter has no pointer position
        const from =
          event.detail > 0
            ? { x: event.clientX, y: event.clientY }
            : {
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              };
        open(project, from, replace);
      }}
    />
  );
}
