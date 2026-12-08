import Icon from "@/components/Icon";
import ImageWithSkeleton from "@/components/ImageWithSkeleton";
import LinkWithIcon from "@/components/LinkWithIcon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import data from "@/data/projects.json";
import { projectSchema } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const { projects } = projectSchema.parse(data);

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProject(params.slug);

  return project
    ? { title: project.name, description: project.description }
    : {};
}

export default function ProjectDetailPage({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const { name, description, tags, links, screens = [] } = project;
  // Phone screenshots sit side by side; desktop screenshots take the full width
  const isPortrait = screens.every((screen) => screen.height > screen.width);

  return (
    <article className="mt-8 flex flex-col gap-10 pb-16">
      <header className="flex flex-col items-start gap-4">
        <LinkWithIcon
          href="/projects"
          position="left"
          icon={<ArrowLeftIcon className="size-5" />}
          text="all projects"
        />
        <h1 className="title">{name}</h1>
        <p className="text-pretty text-muted-foreground">{description}</p>
        <div className="flex flex-wrap gap-1">
          {tags.toSorted().map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        {links.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {links.map((link) => (
              <Button key={link.href} variant="outline" size="sm" asChild>
                <Link href={link.href} target="_blank">
                  <Icon name={link.icon} className="mr-2 size-4" />
                  {link.name}
                </Link>
              </Button>
            ))}
          </div>
        )}
      </header>

      {screens.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className="title text-2xl sm:text-3xl">explore</h2>
          <div
            className={cn(
              "grid gap-10",
              isPortrait && "grid-cols-1 gap-x-6 sm:grid-cols-2",
            )}
          >
            {screens.map((screen) => (
              <figure
                key={screen.image}
                className={cn(
                  "flex flex-col gap-3",
                  isPortrait && "mx-auto w-full max-w-72",
                )}
              >
                <ImageWithSkeleton
                  src={screen.image}
                  alt={`${name}: ${screen.title}`}
                  width={screen.width}
                  height={screen.height}
                  sizes={
                    isPortrait ? "288px" : "(max-width: 768px) 100vw, 704px"
                  }
                  containerClassName="rounded-lg border"
                  className="h-auto w-full"
                />
                <figcaption>
                  <h3 className="font-semibold">{screen.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {screen.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
