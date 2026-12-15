import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Project } from "@/lib/schemas";
import Link from "next/link";
import Markdown from "react-markdown";
import Icon from "./Icon";
import ImageWithSkeleton from "./ImageWithSkeleton";
import ProjectLink from "./project/ProjectLink";
import T from "./T";

const descriptionClass =
  "prose max-w-full text-pretty font-sans text-xs text-muted-foreground dark:prose-invert";

interface Props {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority }: Props) {
  const { name, description, descriptionKm, image, tags, links } = project;

  return (
    <Card className="flex flex-col" data-project-card={project.slug}>
      <CardHeader>
        {image && (
          <ProjectLink project={project}>
            <ImageWithSkeleton
              src={image}
              alt={name}
              width={500}
              height={300}
              sizes="(max-width: 640px) calc(100vw - 4rem), 344px"
              quality={75}
              priority={priority}
              containerClassName="h-40 w-full"
              className="h-40 w-full object-cover object-top"
            />
          </ProjectLink>
        )}
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <CardTitle>
          <ProjectLink project={project} className="hover:underline">
            {name}
          </ProjectLink>
        </CardTitle>
        <T
          en={<Markdown className={descriptionClass}>{description}</Markdown>}
          km={
            descriptionKm && (
              <Markdown className={descriptionClass}>{descriptionKm}</Markdown>
            )
          }
        />
        <ProjectLink
          project={project}
          className="link -my-1 py-1 text-xs font-semibold"
        >
          <T en="Explore project →" km="មើលគម្រោង →" />
        </ProjectLink>
      </CardContent>
      <CardFooter className="flex h-full flex-col items-start justify-between gap-4">
        {tags && tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {tags.toSorted().map((tag) => (
              <Badge
                key={tag}
                className="px-1 py-0 text-[10px]"
                variant="secondary"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
        {links && links.length > 0 && (
          <div className="flex flex-row flex-wrap items-start gap-1">
            {links.toSorted().map((link, idx) => (
              <Link href={link?.href} key={idx} target="_blank">
                <Badge key={idx} className="flex gap-2 px-2 py-1 text-[10px]">
                  <Icon name={link.icon} className="size-3" />
                  <T en={link.name} km={link.nameKm} />
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
