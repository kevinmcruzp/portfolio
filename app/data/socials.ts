import { Github, Instagram, Linkedin, Youtube, type LucideIcon } from "lucide-react";
import { config } from "../config";

export type SocialLink = {
  key: "github" | "linkedin" | "instagram" | "youtube";
  label: string;
  href: string;
  Icon: LucideIcon;
};

/** Só entram as redes com URL configurada: env vazia não vira link quebrado. */
export const SOCIAL_LINKS: SocialLink[] = (
  [
    { key: "github", label: "GitHub", href: config.github, Icon: Github },
    { key: "linkedin", label: "LinkedIn", href: config.linkedin, Icon: Linkedin },
    { key: "instagram", label: "Instagram", href: config.instagram, Icon: Instagram },
    { key: "youtube", label: "YouTube", href: config.youtube, Icon: Youtube },
  ] satisfies SocialLink[]
).filter((link) => link.href);
