import { Experience } from "@/lib/schemas";
import { cn, toKhmerMonth } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/Avatar";
import { Badge } from "./ui/Badge";
import Icon from "./Icon";
import T from "./T";

interface Props {
  experience: Experience;
}

export default function TimelineItem({ experience }: Props) {
  const { name, nameKm, href, logo, logoDark, logoFill, positions } =
    experience;

  return (
    <li className="relative ml-8 py-4 sm:ml-10">
      <MaybeLink
        href={href}
        className={cn(
          "absolute -left-[3.25rem] top-4 flex items-center justify-center rounded-full bg-white sm:-left-16",
          logoDark && "dark:bg-background",
        )}
      >
        <Avatar className="size-10 border sm:size-12">
          <AvatarImage
            src={logo}
            alt={name}
            loading="lazy"
            decoding="async"
            className={cn(
              "bg-white object-contain p-1",
              logoDark && "p-1.5 dark:hidden",
              logoFill && "p-0",
            )}
          />
          {logoDark && (
            <AvatarImage
              src={logoDark}
              alt={name}
              loading="lazy"
              decoding="async"
              className={cn(
                "hidden object-contain p-1.5 dark:block",
                logoFill && "p-0",
              )}
            />
          )}
          <AvatarFallback>{name[0]}</AvatarFallback>
        </Avatar>
      </MaybeLink>
      <div className="flex flex-1 flex-col justify-start gap-2">
        <MaybeLink href={href} className="w-fit">
          <h2 className="text-base font-semibold leading-tight">
            <T en={name} km={nameKm} />
          </h2>
        </MaybeLink>
        <div className="flex flex-col gap-2">
          {positions.map((position) => (
            <div key={`${position.title}-${position.start}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-sm font-medium leading-none text-muted-foreground">
                  <T en={position.title} km={position.titleKm} />
                </p>
                <time className="whitespace-nowrap pr-4 text-xs tabular-nums text-muted-foreground sm:pr-8">
                  <span>
                    <T en={position.start} km={toKhmerMonth(position.start)} />
                  </span>
                  <span>{" - "}</span>
                  <span>
                    <T
                      en={position.end ?? "Present"}
                      km={
                        position.end
                          ? toKhmerMonth(position.end)
                          : "បច្ចុប្បន្ន"
                      }
                    />
                  </span>
                </time>
              </div>
              {position.description && (
                <ul className="ml-4 mt-2 list-outside list-disc">
                  {position.description.map((desc, i) => (
                    <li
                      key={i}
                      className="prose pr-4 text-sm dark:prose-invert sm:pr-8"
                    >
                      <T en={desc} km={position.descriptionKm?.[i]} />
                    </li>
                  ))}
                </ul>
              )}
              {position.links && position.links.length > 0 && (
                <div className="mt-2 flex flex-row flex-wrap items-start gap-2">
                  {position.links.map((link) => (
                    <Link
                      href={link.href}
                      key={link.href}
                      {...(!link.href.startsWith("/") && {
                        target: "_blank",
                        rel: "noreferrer",
                      })}
                    >
                      <Badge title={link.name} className="flex gap-2">
                        <Icon
                          name={link.icon}
                          aria-hidden="true"
                          className="size-3"
                        />
                        <T en={link.name} km={link.nameKm} />
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </li>
  );
}

interface MaybeLinkProps {
  href?: string;
  className: string;
  children: ReactNode;
}

// Some entries have no website to point to
function MaybeLink({ href, className, children }: MaybeLinkProps) {
  if (!href) return <div className={className}>{children}</div>;

  return (
    <Link href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </Link>
  );
}
