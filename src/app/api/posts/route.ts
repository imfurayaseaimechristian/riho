import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const posts = await prisma.post.findMany({ orderBy: { updatedAt: "desc" } });
    return NextResponse.json(posts);
  } catch {
    return NextResponse.json([
      { id: "preview-1", title: "Community programme update", slug: "community-programme-update", excerpt: "A preview story from the ROHO editorial desk.", category: "Programme update", status: "draft", updatedAt: new Date().toISOString() },
    ]);
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  try {
    const post = await prisma.post.create({
      data: {
        title: body.title,
        slug: body.slug,
        excerpt: body.excerpt ?? "",
        content: body.content ?? "",
        category: body.category ?? "News",
        status: body.status ?? "draft",
        image: body.image,
        publishedAt: body.status === "published" ? new Date() : null,
      },
    });
    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Unable to save post. Check the PostgreSQL connection." }, { status: 500 });
  }
}
