import type { SocialIconName } from "../components/Footer/SocialIcon.astro";

export type SocialLink = {
  name: string;
  href: string;
  icon: SocialIconName;
};

export const siteInfo = {
  name: "Parth Shah",
  description:
    "Parth Shah is a software engineer and technical leader building AI systems, platform engineering capabilities, and dependable software.",
  rssTitle: "Engineering notes from Parth Shah",
  email: "partha.shah29@gmail.com",
  socials: {
    email: { name: "Email", href: "mailto:partha.shah29@gmail.com", icon: "mail" },
    rss: { name: "RSS", href: "/rss.xml", icon: "rss" },
  } satisfies Record<string, SocialLink>,
} as const;
