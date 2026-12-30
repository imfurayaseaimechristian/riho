import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    return NextResponse.json(await prisma.sitePage.findMany({ orderBy: { updatedAt: "desc" } }));
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  try {
    const page = await prisma.sitePage.upsert({
      where: { slug: body.slug },
      update: { title: body.title, eyebrow: body.eyebrow, subtitle: body.subtitle, content: body.content ?? {}, status: body.status ?? "draft" },
      create: { slug: body.slug, title: body.title, eyebrow: body.eyebrow, subtitle: body.subtitle, content: body.content ?? {}, status: body.status ?? "draft" },
    });
    return NextResponse.json(page);
  } catch {
    return NextResponse.json({ error: "Unable to save page" }, { status: 500 });
  }
}
