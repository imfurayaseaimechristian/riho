import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  getMediaUsage,
  getSourceMediaUsage,
  listPublicMediaFiles,
  staticMediaId,
  LibraryAsset,
} from "@/lib/media-library";

export async function GET() {
  try {
    const publicFiles = await listPublicMediaFiles();
    let savedAssets: Awaited<ReturnType<typeof prisma.mediaAsset.findMany>> = [];
    let usage = getSourceMediaUsage();
    let warning = "";
    try {
      const [saved, databaseUsage] = await Promise.all([
        prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } }),
        getMediaUsage(),
      ]);
      savedAssets = saved;
      usage = databaseUsage;
    } catch (error) {
      warning = "Website files are shown, but saved uploads and CMS usage details are unavailable.";
      console.error("Unable to load saved media details", error);
    }

    const savedByUrl = new Map(savedAssets.map((asset) => [asset.url, asset]));
    const assets: LibraryAsset[] = publicFiles.map((file) => {
      const saved = savedByUrl.get(file.url);
      return {
        id: saved?.id ?? staticMediaId(file.relativePath),
        name: saved?.name ?? file.name,
        url: file.url,
        alt: saved?.alt ?? "",
        type: saved?.type ?? file.type,
        size: saved?.size ?? file.size,
        source: file.url.startsWith("/uploads/") ? "upload" : "website",
        usedBy: usage.get(file.url) ?? [],
        extension: file.url.slice(file.url.lastIndexOf(".")).toLowerCase(),
      };
    });
    const localUrls = new Set(publicFiles.map((file) => file.url));
    for (const saved of savedAssets) {
      if (localUrls.has(saved.url)) continue;
      assets.push({
        id: saved.id,
        name: saved.name,
        url: saved.url,
        alt: saved.alt ?? "",
        type: saved.type,
        size: saved.size,
        source: saved.url.startsWith("http") ? "external" : "upload",
        usedBy: usage.get(saved.url) ?? [],
        extension: saved.url.includes(".") ? saved.url.slice(saved.url.lastIndexOf(".")).toLowerCase() : "",
      });
    }
    return NextResponse.json(assets.sort((a, b) => a.name.localeCompare(b.name)), {
      headers: warning ? { "X-Media-Warning": warning } : undefined,
    });
  } catch (error) {
    console.error("Unable to load media library", error);
    return NextResponse.json({ error: "Unable to load media library" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  if (typeof body.name !== "string" || !body.name.trim() || typeof body.url !== "string" || !body.url.trim()) {
    return NextResponse.json({ error: "A media name and URL are required" }, { status: 400 });
  }
  if (body.type !== "image" && body.type !== "video") {
    return NextResponse.json({ error: "Media type must be an image or video" }, { status: 400 });
  }
  try {
    const asset = await prisma.mediaAsset.create({
      data: {
        name: body.name.trim(),
        url: body.url.trim(),
        alt: typeof body.alt === "string" ? body.alt : "",
        type: body.type,
        size: Number.isFinite(Number(body.size)) ? Number(body.size) : 0,
      },
    });
    return NextResponse.json(asset, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save media" }, { status: 500 });
  }
}
