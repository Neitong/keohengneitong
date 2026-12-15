import T from "@/components/T";
import type { Project } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import Image from "next/image";
import ProjectLink from "./ProjectLink";

interface Props {
  project: Project;
  className?: string;
}

export default function NextProject({ project, className }: Props) {
  const [h, s, l] = project.color.background;

  return (
    <ProjectLink
      project={project}
      // Keeps the list as the page that Close goes back to
      replace
      style={{ backgroundColor: `hsl(${h} ${s}% ${l}%)` }}
      className={cn(
        "group relative flex min-h-72 flex-col justify-end overflow-hidden p-8 text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white sm:p-12",
        className,
      )}
    >
      {project.image && (
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover opacity-30 transition-transform duration-700 group-hover:scale-105"
        />
      )}
      <span className="relative text-base">
        <T en="Next project" km="គម្រោងបន្ទាប់" />
      </span>
      <span className="relative mt-1 font-serif text-5xl leading-tight sm:text-6xl">
        {project.title ?? project.name}{" "}
        <span
          aria-hidden
          className="inline-block transition-transform group-hover:translate-x-3"
        >
          →
        </span>
      </span>
    </ProjectLink>
  );
}
