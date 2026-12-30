import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    return NextResponse.json(await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } }));
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  try {
    const asset = await prisma.mediaAsset.create({ data: { name: body.name, url: body.url, alt: body.alt ?? "", type: body.type ?? "image", size: Number(body.size ?? 0) } });
    return NextResponse.json(asset, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save media" }, { status: 500 });
  }
}
