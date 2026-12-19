import { AMAZON_PATH } from "@/data/amazonVa";
export const site = {
  name: "Grid Space",
  /* Canonical origin. Single source for metadataBase, the sitemap, robots.txt
     and structured data, so they can never drift apart. No trailing slash.

     Must be the hostname that actually serves, NOT one that redirects: the
     host 308s the apex to www, so canonicals and sitemap entries built from
     the apex would every one of them point at a redirect. */
  url: "https://www.gridspaceagency.com",
  tagline: "Digital Engineering & Design Collective",
  description:
    "Digital Engineering & Design Collective. Fusing technical mastery with visual excellence.",
  email: "gridspaceagency@gmail.com",
  phone: "+1 (504) 944-5444",
  phoneHref: "tel:+15049445444",
};

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Amazon Growth", href: AMAZON_PATH },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/#testimonials" },
  { label: "FAQ", href: "/services#faq" },
];
