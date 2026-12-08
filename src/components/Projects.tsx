import data from "@/data/projects.json";
import { projectSchema } from "@/lib/schemas";
import { ProjectCard } from "./ProjectCard";

interface Props {
  limit?: number;
  // Set where the cards are visible without scrolling
  aboveFold?: boolean;
}

export default function Projects({ limit, aboveFold }: Props) {
  let projects = projectSchema.parse(data).projects;
  if (limit) {
    projects = projects.slice(0, limit);
  }

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {projects.map((project, id) => (
        <ProjectCard
          key={id}
          project={project}
          priority={aboveFold && id < 2}
        />
      ))}
    </section>
  );
}
