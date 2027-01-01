import { prisma } from "./prisma";
import { ManagedSitePage, SITE_PAGES } from "./site-pages";

export async function getManagedSitePages(): Promise<ManagedSitePage[]> {
  const savedPages = await prisma.sitePage.findMany({
    where: { slug: { in: SITE_PAGES.map((page) => page.slug) } },
    orderBy: { updatedAt: "desc" },
  }).catch(() => []);
  const savedBySlug = new Map(savedPages.map((page) => [page.slug, page]));

  return SITE_PAGES.map((page) => {
    const saved = savedBySlug.get(page.slug);
    return {
      ...saved,
      slug: page.slug,
      title: saved?.title ?? page.title,
      content: (saved?.content as Record<string, unknown> | undefined) ?? {},
      status: saved?.status === "hidden" ? "hidden" : saved?.status === "deleted" ? "deleted" : "published",
      updatedAt: saved?.updatedAt?.toISOString(),
    };
  });
}

export async function getContentBlock(page: string, key: string, fallback = "") {
  try {
    const block = await prisma.contentBlock.findUnique({
      where: { page_key: { page, key } },
    });
    return block?.visible ? block.value : block ? "" : fallback;
  } catch {
    return fallback;
  }
}

export async function getContentBlocks(page: string) {
  try {
    return await prisma.contentBlock.findMany({
      where: { page, visible: true },
      orderBy: { order: "asc" },
    });
  } catch {
    return [];
  }
}

export async function getSiteSetting(key: string, fallback = "") {
  try {
    const setting = await prisma.siteSetting.findUnique({ where: { key } });
    if (!setting) return fallback;
    return typeof setting.value === "string" ? setting.value : fallback;
  } catch {
    return fallback;
  }
}
