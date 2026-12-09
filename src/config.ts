import type { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  title: "Sahil A.",
  description: "here be dragons",
  siteUrl: "https://sahil.im",
  apiBaseUrl: "https://api.sahil.im",
  author: {
    name: "Sahil A.",
    bio: "I am not what happened to me. I am what I choose to become.",
    motto: "here be dragons",
  },
  nav: [
    { label: "/home", href: "/" },
    { label: "/about", href: "/about" },
    { label: "/portfolio", href: "/portfolio" },
    { label: "/blog", href: "/blog" },
    { label: "/now", href: "/now" },
    { label: "/uses", href: "/uses" },
  ],
  socials: {
    github: "https://github.com/sahilium",
    twitter: "",
    linkedin: "",
    mastodon: "https://mastodon.social/@sahilium",
    matrix: "https://matrix.to/#/@nonomino:matrix.org",
    email: "mailto:hello@sahil.im",
  },
  postsPerPage: 10,
  analytics: {
    umami: {
      websiteId: "83ca8dfa-a525-4967-9fff-612254dc8f60",
      src: "https://analytics.sahil.im/script.js",
    },
  },
  rss: {
    title: "Sahil A.",
    description: "here be dragons",
  },
};
