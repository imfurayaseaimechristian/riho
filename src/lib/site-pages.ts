export const SITE_PAGES = [
  { slug: "home", title: "Home" },
  { slug: "about", title: "About Us" },
  { slug: "programmes", title: "Our Programmes" },
  { slug: "impact", title: "Our Impact" },
  { slug: "get-involved", title: "Get Involved" },
  { slug: "news", title: "News & Stories" },
  { slug: "contact", title: "Contact" },
  { slug: "privacy", title: "Privacy Notice" },
] as const;

export type SitePageSlug = (typeof SITE_PAGES)[number]["slug"];

export type ManagedSitePage = {
  id?: string;
  slug: SitePageSlug;
  title: string;
  eyebrow?: string | null;
  subtitle?: string | null;
  content: Record<string, unknown>;
  status: "published" | "hidden" | "deleted";
  updatedAt?: string;
};
