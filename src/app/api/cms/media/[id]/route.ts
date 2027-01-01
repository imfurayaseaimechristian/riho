import { NextResponse } from "next/server";
import { access, unlink, writeFile } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";
import { getMediaUsage, MEDIA_TYPES, resolveStaticMediaId } from "@/lib/media-library";

type RouteContext = { params: Promise<{ id: string }> };

function getPublicFilePath(url: string) {
  if (!url.startsWith("/") || url.startsWith("//")) throw new Error("Only website files can be replaced");
  const publicRoot = path.resolve(process.cwd(), "public");
  const filePath = path.resolve(publicRoot, url.slice(1));
  if (!filePath.startsWith(`${publicRoot}${path.sep}`)) throw new Error("Invalid media path");
  return filePath;
}

export async function PUT(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof Blob) || file.size === 0) {
    return NextResponse.json({ error: "Choose a replacement file" }, { status: 400 });
  }
  const newType = MEDIA_TYPES[file.type];
  if (!newType) {
    return NextResponse.json({ error: "Use JPEG, PNG, WebP, GIF, SVG, MP4, WebM or OGG media" }, { status: 400 });
  }
  if (file.size > 100 * 1024 * 1024) {
    return NextResponse.json({ error: "Media files must be smaller than 100 MB" }, { status: 413 });
  }

  try {
    const staticPath = resolveStaticMediaId(id);
    const asset = staticPath ? null : await prisma.mediaAsset.findUnique({ where: { id } });
    if (!staticPath && !asset) return NextResponse.json({ error: "Media not found" }, { status: 404 });
    const url = staticPath?.url ?? asset?.url ?? "";
    const filePath = staticPath?.filePath ?? getPublicFilePath(url);
    await access(filePath);
    const currentExtension = path.extname(filePath).toLowerCase();
    const currentType = Object.values(MEDIA_TYPES).find((media) =>
      media.extension === currentExtension
      || (media.extension === ".jpg" && currentExtension === ".jpeg")
      || (media.extension === ".ogg" && currentExtension === ".ogv"),
    );
    if (!currentType || currentType.type !== newType.type || currentType.extension !== newType.extension) {
      return NextResponse.json({ error: `Choose a replacement with the same file format (${path.extname(filePath)})` }, { status: 415 });
    }

    await writeFile(filePath, Buffer.from(await file.arrayBuffer()));
    if (asset) {
      await prisma.mediaAsset.update({
        where: { id },
        data: { type: file.type, size: file.size },
      });
    }
    return NextResponse.json({ ok: true, url, type: newType.type, size: file.size });
  } catch (error) {
    console.error("Unable to replace media", error);
    return NextResponse.json({ error: "Unable to replace media" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  try {
    const staticPath = resolveStaticMediaId(id);
    const asset = staticPath ? null : await prisma.mediaAsset.findUnique({ where: { id } });
    if (!staticPath && !asset) return NextResponse.json({ error: "Media not found" }, { status: 404 });
    const url = staticPath?.url ?? asset?.url ?? "";
    const usage = await getMediaUsage();
    const references = usage.get(url) ?? [];
    if (references.length > 0) {
      return NextResponse.json({
        error: "This media is used on the website. Replace it, or remove its page references before deleting it.",
        usedBy: references,
      }, { status: 409 });
    }

    if (staticPath) {
      await unlink(staticPath.filePath);
    } else {
      const filePath = url.startsWith("/") ? getPublicFilePath(url) : null;
      if (filePath) await unlink(filePath).catch((error: NodeJS.ErrnoException) => {
        if (error.code !== "ENOENT") throw error;
      });
      await prisma.mediaAsset.delete({ where: { id } });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Unable to remove media", error);
    return NextResponse.json({ error: "Unable to remove media" }, { status: 500 });
  }
}
