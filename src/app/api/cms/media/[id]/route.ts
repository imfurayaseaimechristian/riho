import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { unlink } from "fs/promises";
import path from "path";

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    const asset = await prisma.mediaAsset.findUnique({ where: { id } });
    if (asset?.url.startsWith("/uploads/")) {
      await unlink(path.join(process.cwd(), "public", asset.url.replace(/^\/+/, ""))).catch(() => undefined);
    }
    await prisma.mediaAsset.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to remove media" }, { status: 500 });
  }
}
