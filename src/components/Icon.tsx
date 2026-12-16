import {
  Facebook,
  FileText,
  Github,
  Globe,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  Send,
  Youtube,
  type LucideProps,
} from "lucide-react";

// Lucide has no TikTok icon, so this one is drawn in the same style
function TikTok(props: Omit<LucideProps, "ref">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14 3v12a4 4 0 1 1-4-4" />
      <path d="M14 3c0 3 2 5 5 5" />
    </svg>
  );
}

const iconMap = {
  facebook: Facebook,
  "file-text": FileText,
  github: Github,
  globe: Globe,
  instagram: Instagram,
  layers: Layers,
  linkedin: Linkedin,
  mail: Mail,
  telegram: Send,
  tiktok: TikTok,
  youtube: Youtube,
} as const;

export type IconName = keyof typeof iconMap;

interface IconProps extends Omit<LucideProps, "ref"> {
  name: IconName;
}

/**
 * Renders a Lucide icon from an explicit map to avoid bundling all dynamic icon imports in dev.
 */
export default function Icon({ name, ...props }: IconProps) {
  const LucideIcon = iconMap[name];
  if (!LucideIcon) return null;

  return <LucideIcon {...props} />;
}
