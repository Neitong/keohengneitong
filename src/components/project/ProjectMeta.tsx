import Icon from "@/components/Icon";
import T from "@/components/T";
import type { Project } from "@/lib/schemas";
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";

export function AllProjects() {
  return (
    <Link
      href="/projects"
      className="project-in inline-flex items-center gap-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeftIcon className="size-4" aria-hidden />
      <T en="all projects" km="គម្រោងទាំងអស់" />
    </Link>
  );
}

export function Tags({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap content-start gap-2">
      {project.tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-white/15 px-3 py-1 text-sm font-medium"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  if (project.links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {project.links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          target="_blank"
          className="flex h-11 items-center gap-2 rounded-full border border-white/50 px-5 text-sm font-semibold transition-colors hover:bg-white hover:text-gray-950"
        >
          <Icon name={link.icon} className="size-4" />
          <T en={link.name} km={link.nameKm} />
        </Link>
      ))}
    </div>
  );
}
