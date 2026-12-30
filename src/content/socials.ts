import { Mail, type LucideIcon } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { heroContent } from "@/content/hero";

type IconComponent = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

export type SocialLink = {
  id: "github" | "linkedin" | "email";
  href: string;
  Icon: IconComponent;
  external: boolean;
};

export const socialLinks = [
  { 
    id: "github", 
    href: heroContent.social.github, 
    Icon: GithubIcon,
    external: true },
  {
    id: "linkedin",
    href: heroContent.social.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
  { id: "email", 
    href: `mailto:${heroContent.social.email}`, 
    Icon: Mail,
    external: false },
] as const;

export type SocialId = (typeof socialLinks)[number]["id"];
