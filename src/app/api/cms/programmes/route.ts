import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    return NextResponse.json(await prisma.programme.findMany({ orderBy: { order: "asc" } }));
  } catch (error) {
    console.error("Unable to load programmes", error);
    return NextResponse.json({ error: "Unable to load programmes" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  try {
    const item = await prisma.programme.upsert({
      where: { slug: body.slug },
      update: { title: body.title, summary: body.summary, description: body.description, image: body.image, order: Number(body.order ?? 0), published: body.published !== false },
      create: { title: body.title, slug: body.slug, summary: body.summary, description: body.description, image: body.image, order: Number(body.order ?? 0), published: body.published !== false },
    });
    return NextResponse.json(item);
  } catch {
    return NextResponse.json({ error: "Unable to save programme" }, { status: 500 });
  }
}
