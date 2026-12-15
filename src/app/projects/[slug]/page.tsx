import CloseProject from "@/components/project/CloseProject";
import ProjectGallery from "@/components/project/ProjectGallery";
import ProjectStage from "@/components/project/ProjectStage";
import data from "@/data/projects.json";
import { projectSchema, type ProjectColor } from "@/lib/schemas";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const { projects } = projectSchema.parse(data);

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find(({ slug }) => slug === params.slug);

  return project
    ? { title: project.name, description: project.description }
    : {};
}

// Repaints the whole site, header and footer included, in the project's colour
// for as long as its page is open. Same in light and dark mode.
function pageColors({ background: [h, s, l] }: ProjectColor) {
  const raised = `${h} ${s}% ${l + 7}%`;

  return `body {
    --background: ${h} ${s}% ${l}%;
    --foreground: 0 0% 100%;
    --muted: ${raised};
    --secondary: ${raised};
    --accent: ${raised};
    --secondary-foreground: 0 0% 100%;
    --accent-foreground: 0 0% 100%;
    --muted-foreground: ${h} 60% 91%;
    --border: ${h} ${s}% ${l + 18}%;
    --ring: 0 0% 100%;
  }`;
}

export default function ProjectDetailPage({ params }: Props) {
  const index = projects.findIndex(({ slug }) => slug === params.slug);
  const project = projects[index];
  if (!project) notFound();

  const next =
    projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;
  const screens = project.screens ?? [];
  // Phone screenshots go on a phone; wide ones get the sideways gallery
  const isPortrait =
    screens.length > 0 && screens.every(({ width, height }) => height > width);
  const Layout = isPortrait ? ProjectStage : ProjectGallery;

  return (
    // Clipped because the entrance animations start outside the screen
    <article data-project-page={project.slug} className="overflow-x-clip">
      <style dangerouslySetInnerHTML={{ __html: pageColors(project.color) }} />
      <CloseProject project={project} />
      <Layout project={project} next={next} />
    </article>
  );
}
