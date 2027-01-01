import { NextResponse } from "next/server";
import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";
import { MEDIA_TYPES } from "@/lib/media-library";

export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("file");
  const alt = String(form.get("alt") ?? "");
  if (!(file instanceof Blob) || file.size === 0) {
    return NextResponse.json({ error: "Choose an image file" }, { status: 400 });
  }
  const name = String((file as File).name ?? "image");
  const mediaType = MEDIA_TYPES[file.type];
  if (!mediaType) {
    return NextResponse.json({ error: "Use JPEG, PNG, WebP, GIF, SVG, MP4, WebM or OGG media" }, { status: 400 });
  }
  if (file.size > 100 * 1024 * 1024) {
    return NextResponse.json({ error: "Media files must be smaller than 100 MB" }, { status: 413 });
  }
  const safeBase = path.basename(name, path.extname(name)).replace(/[^a-z0-9-_]/gi, "-").toLowerCase() || "media";
  const filename = `${safeBase}-${Date.now()}${mediaType.extension}`;
  const directory = path.join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true });
  const target = path.join(directory, filename);
  await writeFile(target, Buffer.from(await file.arrayBuffer()));
  const url = `/uploads/${filename}`;
  try {
    await prisma.mediaAsset.create({
      data: { name: filename, url, alt, type: file.type, size: file.size },
    });
  } catch (error) {
    await unlink(target).catch((cleanupError) => console.error("Unable to clean up unregistered media", cleanupError));
    console.error("Unable to register uploaded media", error);
    return NextResponse.json({ error: "Unable to save media metadata" }, { status: 500 });
  }
  return NextResponse.json({ name: filename, url, alt, type: mediaType.type, size: file.size });
}
