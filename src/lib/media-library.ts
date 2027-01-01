import { readdir, stat } from "fs/promises";
import path from "path";
import { prisma } from "./prisma";

export const MEDIA_TYPES: Record<string, { type: "image" | "video"; extension: string }> = {
  "image/jpeg": { type: "image", extension: ".jpg" },
  "image/png": { type: "image", extension: ".png" },
  "image/webp": { type: "image", extension: ".webp" },
  "image/gif": { type: "image", extension: ".gif" },
  "image/svg+xml": { type: "image", extension: ".svg" },
  "video/mp4": { type: "video", extension: ".mp4" },
  "video/webm": { type: "video", extension: ".webm" },
  "video/ogg": { type: "video", extension: ".ogg" },
};

const extensionTypes: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".ogg": "video/ogg",
  ".ogv": "video/ogg",
};

const sourceUsage: Record<string, string[]> = {
  "/images/environment-action.jpg": ["Home", "Programmes", "Photo gallery"],
  "/images/kigali-hero.jpg": ["Home", "News", "Programmes", "Photo gallery"],
  "/images/modern-city.jpg": ["Home content fallback"],
  "/images/nature-landscape.jpg": ["Home", "Programmes", "Photo gallery"],
  "/images/roho-square-pattern.png": ["Footer background"],
  "/images/women-enterprise.jpg": ["Home", "About", "Get involved", "Programmes", "Photo gallery"],
  "/images/youth-learning.jpg": ["Home", "News", "Programmes", "Photo gallery"],
  "/roho-logo-dark.png": ["Header", "Footer"],
  "/roho-logo-light.png": ["Header", "Footer"],
};

export type LibraryAsset = {
  id: string;
  name: string;
  url: string;
  alt: string;
  type: string;
  size: number;
  source: "website" | "upload" | "external";
  usedBy: string[];
  extension: string;
};

export async function listPublicMediaFiles() {
  const publicRoot = path.resolve(process.cwd(), "public");
  const result: Array<{ relativePath: string; url: string; name: string; type: string; size: number }> = [];
  async function walk(directory: string): Promise<void> {
    const entries = await readdir(directory, { withFileTypes: true });
    for (const entry of entries) {
      const filePath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        await walk(filePath);
        continue;
      }
      if (!entry.isFile()) continue;
      const extension = path.extname(entry.name).toLowerCase();
      const type = extensionTypes[extension];
      if (!type) continue;
      const fileStat = await stat(filePath);
      const relativePath = path.relative(publicRoot, filePath).split(path.sep).join("/");
      result.push({
        relativePath,
        url: `/${relativePath}`,
        name: entry.name,
        type,
        size: fileStat.size,
      });
    }
  }
  await walk(publicRoot);
  return result;
}

export function staticMediaId(relativePath: string) {
  return `static:${Buffer.from(relativePath).toString("base64url")}`;
}

export function resolveStaticMediaId(id: string) {
  if (!id.startsWith("static:")) return null;
  const relativePath = Buffer.from(id.slice("static:".length), "base64url").toString("utf8");
  const normalized = path.normalize(relativePath);
  if (
    !relativePath
    || path.isAbsolute(relativePath)
    || normalized === ".."
    || normalized.startsWith(`..${path.sep}`)
  ) {
    throw new Error("Invalid media path");
  }
  const publicRoot = path.resolve(process.cwd(), "public");
  const filePath = path.resolve(publicRoot, normalized);
  if (!filePath.startsWith(`${publicRoot}${path.sep}`)) throw new Error("Invalid media path");
  return { filePath, url: `/${relativePath.split(path.sep).join("/")}` };
}

export function getSourceMediaUsage() {
  return new Map(Object.entries(sourceUsage));
}

export async function getMediaUsage() {
  const [blocks, programmes, posts] = await Promise.all([
    prisma.contentBlock.findMany({ select: { page: true, label: true, image: true, value: true, type: true } }),
    prisma.programme.findMany({ select: { title: true, image: true } }),
    prisma.post.findMany({ select: { title: true, image: true } }),
  ]);
  const usage = new Map<string, Set<string>>();
  function add(url: string | null | undefined, label: string) {
    if (!url) return;
    const labels = usage.get(url) ?? new Set<string>();
    labels.add(label);
    usage.set(url, labels);
  }

  for (const [url, labels] of getSourceMediaUsage()) {
    for (const label of labels) add(url, label);
  }
  for (const block of blocks) {
    add(block.image, `${block.page}: ${block.label}`);
    if (block.type === "image") add(block.value, `${block.page}: ${block.label}`);
  }
  for (const programme of programmes) add(programme.image, `Programme: ${programme.title}`);
  for (const post of posts) add(post.image, `News: ${post.title}`);

  return new Map(Array.from(usage, ([url, labels]) => [url, Array.from(labels)]));
}
