import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("file");
  const alt = String(form.get("alt") ?? "");
  if (!(file instanceof Blob) || file.size === 0) {
    return NextResponse.json({ error: "Choose an image file" }, { status: 400 });
  }
  const name = String((file as File).name ?? "image");
  if (!/^image\/(jpeg|png|webp|gif|svg\+xml)$/.test(file.type)) {
    return NextResponse.json({ error: "Only JPEG, PNG, WebP, GIF or SVG images are allowed" }, { status: 400 });
  }
  const extension = path.extname(name).toLowerCase() || ".jpg";
  const safeBase = name.replace(path.extname(name), "").replace(/[^a-z0-9-_]/gi, "-").toLowerCase();
  const filename = `${safeBase}-${Date.now()}${extension}`;
  const directory = path.join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()));
  const url = `/uploads/${filename}`;
  try {
    await prisma.mediaAsset.create({ data: { name: filename, url, alt, type: file.type, size: file.size } });
  } catch {
    // The file remains available even if database metadata cannot be stored.
  }
  return NextResponse.json({ name: filename, url, alt, type: file.type, size: file.size });
}
