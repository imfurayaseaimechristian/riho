import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { SITE_PAGES } from "@/lib/site-pages";

export async function GET() {
  try {
    const savedPages = await prisma.sitePage.findMany({
      where: { slug: { in: SITE_PAGES.map((page) => page.slug) } },
      orderBy: { updatedAt: "desc" },
    });
    const savedBySlug = new Map(savedPages.map((page) => [page.slug, page]));
    const pages = SITE_PAGES.flatMap((page) => {
      const saved = savedBySlug.get(page.slug);
      if (saved?.status === "deleted") return [];
      return [{
        ...saved,
        slug: page.slug,
        title: saved?.title ?? page.title,
        eyebrow: saved?.eyebrow ?? "",
        subtitle: saved?.subtitle ?? "",
        content: saved?.content ?? {},
        status: saved?.status === "hidden" ? "hidden" : "published",
        updatedAt: saved?.updatedAt ?? null,
      }];
    });
    return NextResponse.json(pages);
  } catch {
    return NextResponse.json(SITE_PAGES.map((page) => ({ ...page, status: "published", content: {} })));
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!SITE_PAGES.some((page) => page.slug === body.slug) || !body.title?.trim()) {
    return NextResponse.json({ error: "Select a valid page and enter a page name" }, { status: 400 });
  }
  if (!["published", "hidden", "deleted"].includes(body.status)) {
    return NextResponse.json({ error: "Invalid page status" }, { status: 400 });
  }
  try {
    const page = await prisma.$transaction(async (transaction) => {
      const savedPage = await transaction.sitePage.upsert({
        where: { slug: body.slug },
        update: {
          title: body.title,
          eyebrow: body.eyebrow,
          subtitle: body.subtitle,
          content: body.status === "deleted" ? {} : body.content ?? {},
          status: body.status,
        },
        create: {
          slug: body.slug,
          title: body.title,
          eyebrow: body.eyebrow,
          subtitle: body.subtitle,
          content: body.status === "deleted" ? {} : body.content ?? {},
          status: body.status,
        },
      });
      if (body.status === "deleted") {
        await transaction.contentBlock.deleteMany({ where: { page: body.slug } });
      }
      return savedPage;
    });
    return NextResponse.json(page);
  } catch {
    return NextResponse.json({ error: "Unable to save page" }, { status: 500 });
  }
}
