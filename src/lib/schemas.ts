import type { IconName } from "../components/Icon";
import { z } from "zod";

// Fields ending in Km are the Khmer text; English is used when one is missing
const iconLink = z.object({
  name: z.string(),
  nameKm: z.string().optional(),
  href: z.string().url(),
  icon: z.custom<IconName>(),
});
export type IconLink = z.infer<typeof iconLink>;

// Can also point to a page on this site, such as /projects
const pageLink = iconLink.extend({
  href: z.union([z.string().url(), z.string().startsWith("/")]),
});

const projectScreen = z.object({
  title: z.string(),
  titleKm: z.string().optional(),
  description: z.string(),
  descriptionKm: z.string().optional(),
  image: z.string(),
  width: z.number(),
  height: z.number(),
});
export type ProjectScreen = z.infer<typeof projectScreen>;

// Hue, saturation %, lightness %. White text sits on the background colour,
// so keep it dark or strong.
const hsl = z.tuple([z.number(), z.number(), z.number()]);
const projectColor = z.object({ background: hsl, accent: hsl });
export type ProjectColor = z.infer<typeof projectColor>;

const project = z.object({
  slug: z.string(),
  name: z.string(),
  // The big heading on the project's page; the name is used when missing
  title: z.string().optional(),
  subtitle: z.string().optional(),
  description: z.string(),
  descriptionKm: z.string().optional(),
  image: z.string().optional(),
  color: projectColor.default({
    background: [217, 45, 22],
    accent: [213, 94, 68],
  }),
  tags: z.array(z.string()),
  links: z.array(iconLink),
  screens: z.array(projectScreen).optional(),
});
export const projectSchema = z.object({ projects: z.array(project) });
export type Project = z.infer<typeof project>;

const experiencePosition = z.object({
  title: z.string(),
  titleKm: z.string().optional(),
  start: z.string(),
  end: z.string().optional(),
  description: z.array(z.string()).optional(),
  descriptionKm: z.array(z.string()).optional(),
  links: z.array(pageLink).optional(),
});
export type ExperiencePosition = z.infer<typeof experiencePosition>;

const experience = z.object({
  name: z.string(),
  nameKm: z.string().optional(),
  href: z.string().optional(),
  logo: z.string(),
  // For logos that need a dark background in dark mode
  logoDark: z.string().optional(),
  // For logos with their own background that should fill the circle
  logoFill: z.boolean().optional(),
  positions: z.array(experiencePosition).min(1),
});
export type Experience = z.infer<typeof experience>;

export const careerSchema = z.object({ career: z.array(experience) });
export const researchSchema = z.object({ research: z.array(experience) });
export const educationSchema = z
  .object({
    education: z.array(experience).optional(),
    experiences: z.array(experience).optional(),
  })
  .transform((data) => {
    const education = data.education ?? data.experiences;

    if (!education) {
      throw new z.ZodError([
        {
          code: z.ZodIssueCode.invalid_type,
          expected: "array",
          received: "undefined",
          path: ["education"],
          message: "Required",
        },
      ]);
    }

    return { education };
  });
export const socialSchema = z.object({ socials: z.array(iconLink) });

export const linksSchema = z.object({ links: z.array(pageLink) });
