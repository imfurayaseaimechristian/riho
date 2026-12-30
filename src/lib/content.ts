import { prisma } from "./prisma";

export async function getContentBlock(page: string, key: string, fallback = "") {
  try {
    const block = await prisma.contentBlock.findUnique({
      where: { page_key: { page, key } },
    });
    return block?.visible ? block.value : block ? "" : fallback;
  } catch {
    return fallback;
  }
}

export async function getContentBlocks(page: string) {
  try {
    return await prisma.contentBlock.findMany({
      where: { page, visible: true },
      orderBy: { order: "asc" },
    });
  } catch {
    return [];
  }
}

export async function getSiteSetting(key: string, fallback = "") {
  try {
    const setting = await prisma.siteSetting.findUnique({ where: { key } });
    if (!setting) return fallback;
    return typeof setting.value === "string" ? setting.value : fallback;
  } catch {
    return fallback;
  }
}
