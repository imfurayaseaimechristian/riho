import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const defaults: Record<string, Array<{ section: string; label: string; key: string; value: string; type: string; link?: string; image?: string; order: number }>> = {
  home: [
    { section: "Hero", label: "Hero eyebrow", key: "hero-eyebrow", value: "Rwanda · Community-led futures", type: "eyebrow", order: 1 },
    { section: "Hero", label: "Hero title", key: "hero-title", value: "Preserving heritage.", type: "heading", order: 2 },
    { section: "Hero", label: "Hero highlighted title", key: "hero-highlight", value: "Empowering communities.", type: "heading", order: 3 },
    { section: "Hero", label: "Hero final title", key: "hero-title-end", value: "Building hope.", type: "heading", order: 4 },
    { section: "Hero", label: "Hero introduction", key: "hero-intro", value: "Rock of Hope (ROHO) works with communities to protect cultural heritage, strengthen skills and create inclusive opportunities for sustainable development.", type: "paragraph", order: 5 },
    { section: "Hero", label: "Primary button", key: "hero-primary-button", value: "Explore our programmes", type: "button", link: "/programmes", order: 6 },
    { section: "Hero", label: "Secondary button", key: "hero-secondary-button", value: "Get involved", type: "button", link: "/get-involved", order: 7 },
    { section: "Hero", label: "Hero image", key: "hero-image", value: "Illustrative modern city skyline", type: "image", image: "/images/modern-city.jpg", order: 8 },
    { section: "Welcome", label: "Welcome eyebrow", key: "welcome-eyebrow", value: "Welcome to ROHO", type: "eyebrow", order: 9 },
    { section: "Welcome", label: "Welcome title", key: "welcome-title", value: "Culture is a foundation, not a relic.", type: "heading", order: 10 },
    { section: "Welcome", label: "Welcome text", key: "welcome-text", value: "Culture, knowledge, creativity and natural resources are important foundations for strong communities. ROHO connects these assets with practical learning and opportunities for young people, women, artisans, cultural practitioners and communities.", type: "paragraph", order: 11 },
    { section: "Focus areas", label: "Cultural heritage", key: "focus-cultural-heritage", value: "Preserving knowledge, arts, music, dance, clothing, crafts and oral histories.", type: "text", order: 12 },
    { section: "Focus areas", label: "Community tourism", key: "focus-community-tourism", value: "Supporting responsible tourism that keeps opportunity close to communities.", type: "text", order: 13 },
    { section: "Focus areas", label: "Youth pathways", key: "focus-youth-pathways", value: "Building practical skills, mentorship and routes towards work and enterprise.", type: "text", order: 14 },
    { section: "Focus areas", label: "Women’s empowerment", key: "focus-womens-empowerment", value: "Advancing technical, business and leadership opportunities for women.", type: "text", order: 15 },
    { section: "Focus areas", label: "Creative livelihoods", key: "focus-creative-livelihoods", value: "Helping artisans improve quality and reach responsible markets.", type: "text", order: 16 },
    { section: "Focus areas", label: "Environment & inclusion", key: "focus-environment-inclusion", value: "Encouraging stewardship and wider participation in community life.", type: "text", order: 17 },
    { section: "Story cards", label: "Youth image", key: "story-youth-image", value: "Illustrative young adults taking part in a digital learning session", type: "image", image: "/images/youth-learning.jpg", order: 18 },
    { section: "Story cards", label: "Women enterprise image", key: "story-women-image", value: "Illustrative women collaborating in a modern workplace", type: "image", image: "/images/women-enterprise.jpg", order: 19 },
    { section: "Story cards", label: "Environment image", key: "story-environment-image", value: "Illustrative hands caring for plant life", type: "image", image: "/images/environment-action.jpg", order: 20 },
    { section: "Approach", label: "Approach eyebrow", key: "approach-eyebrow", value: "A community-centred approach", type: "eyebrow", order: 21 },
    { section: "Approach", label: "Approach title", key: "approach-title", value: "Lasting change begins with listening.", type: "heading", order: 22 },
    { section: "Approach", label: "Support button", key: "approach-support", value: "Support our work", type: "button", link: "/get-involved", order: 23 },
    { section: "Approach", label: "Partner button", key: "approach-partner", value: "Become a partner", type: "button", link: "/contact", order: 24 },
  ],
  about: [
    { section: "Page heading", label: "Page eyebrow", key: "hero-eyebrow", value: "About us", type: "eyebrow", order: 1 },
    { section: "Page heading", label: "Page title", key: "hero-title", value: "Heritage has a future when communities lead.", type: "heading", order: 2 },
    { section: "Page heading", label: "Page introduction", key: "hero-intro", value: "Rock of Hope (ROHO) is conceived as an independent public-benefit organisation centred on community development and cultural heritage in Rwanda.", type: "paragraph", order: 3 },
    { section: "Main image", label: "Community image", key: "about-community-image", value: "Illustrative community collaboration in a modern workplace", type: "image", image: "/images/women-enterprise.jpg", order: 4 },
    { section: "Our vision", label: "Vision", key: "vision", value: "A society that values its culture, people and natural resources.", type: "heading", order: 5 },
    { section: "Our mission", label: "Mission", key: "mission", value: "To preserve and promote cultural heritage, strengthen community participation, empower young people and women, and support inclusive development through education, training, exchange and community-led initiative.", type: "paragraph", order: 6 },
    { section: "Values", label: "Respect", key: "value-respect", value: "People, culture and community knowledge come first.", type: "text", order: 7 },
    { section: "Values", label: "Participation", key: "value-participation", value: "Plan together and preserve local ownership.", type: "text", order: 8 },
    { section: "Values", label: "Inclusion", key: "value-inclusion", value: "Protect dignity and equal opportunity for all.", type: "text", order: 9 },
    { section: "Values", label: "Integrity", key: "value-integrity", value: "Act with transparency, accountability and care.", type: "text", order: 10 },
  ],
  programmes: [
    { section: "Page heading", label: "Page eyebrow", key: "hero-eyebrow", value: "Our programmes", type: "eyebrow", order: 1 },
    { section: "Page heading", label: "Page title", key: "hero-title", value: "Connected areas of practical, community-led work.", type: "heading", order: 2 },
    { section: "Page heading", label: "Page introduction", key: "hero-intro", value: "ROHO brings heritage, skills, enterprise, environment and inclusion into one programme framework.", type: "paragraph", order: 3 },
    { section: "Programme 1", label: "Cultural Heritage Preservation", key: "programme-heritage", value: "Documenting and preserving oral histories, music, dance, clothing, crafts and intergenerational knowledge.", type: "paragraph", order: 4 },
    { section: "Programme 2", label: "Community-Based Tourism", key: "programme-tourism", value: "Training local guides, strengthening cooperatives and connecting responsible initiatives with markets.", type: "paragraph", order: 5 },
    { section: "Programme 3", label: "Youth Skills & Employment", key: "programme-youth", value: "Supporting hospitality, craft, digital, fashion and entrepreneurship pathways.", type: "paragraph", order: 6 },
    { section: "Programme 4", label: "Women’s Economic Empowerment", key: "programme-women", value: "Building technical, business, leadership and cooperative opportunities for women.", type: "paragraph", order: 7 },
    { section: "Programme 5", label: "Craft & Creative Livelihoods", key: "programme-craft", value: "Improving product quality, costing, packaging and responsible market access.", type: "paragraph", order: 8 },
    { section: "Programme 6", label: "Environmental Responsibility", key: "programme-environment", value: "Promoting conservation awareness, waste reduction and appropriate local action.", type: "paragraph", order: 9 },
    { section: "Programme 7", label: "Cultural Education & Exchange", key: "programme-education", value: "Creating school, university, workshop and international learning connections.", type: "paragraph", order: 10 },
    { section: "Programme 8", label: "Inclusive Tourism", key: "programme-inclusive", value: "Supporting accessible experiences and participation of persons with disabilities.", type: "paragraph", order: 11 },
  ],
  impact: [
    { section: "Page heading", label: "Page eyebrow", key: "hero-eyebrow", value: "Our impact", type: "eyebrow", order: 1 },
    { section: "Page heading", label: "Page title", key: "hero-title", value: "Measure what matters. Learn, improve and report.", type: "heading", order: 2 },
    { section: "Page heading", label: "Page introduction", key: "hero-intro", value: "ROHO’s impact framework is designed around reliable programme records, transparent reporting and respectful community feedback.", type: "paragraph", order: 3 },
  ],
  "get-involved": [
    { section: "Page heading", label: "Page eyebrow", key: "hero-eyebrow", value: "Get involved", type: "eyebrow", order: 1 },
    { section: "Page heading", label: "Page title", key: "hero-title", value: "Your skills, partnership or support can help opportunity grow.", type: "heading", order: 2 },
    { section: "Page heading", label: "Page introduction", key: "hero-intro", value: "Find a considered way to contribute to heritage preservation, community learning and inclusive development.", type: "paragraph", order: 3 },
  ],
  news: [
    { section: "Page heading", label: "Page eyebrow", key: "hero-eyebrow", value: "News & stories", type: "eyebrow", order: 1 },
    { section: "Page heading", label: "Page title", key: "hero-title", value: "Learning from communities. Sharing verified progress.", type: "heading", order: 2 },
    { section: "Page heading", label: "Page introduction", key: "hero-intro", value: "Updates, community voices and cultural stories will be published respectfully, accurately and with informed consent.", type: "paragraph", order: 3 },
  ],
  contact: [
    { section: "Page heading", label: "Page eyebrow", key: "hero-eyebrow", value: "Contact", type: "eyebrow", order: 1 },
    { section: "Page heading", label: "Page title", key: "hero-title", value: "Let’s begin a useful conversation.", type: "heading", order: 2 },
    { section: "Page heading", label: "Page introduction", key: "hero-intro", value: "ROHO welcomes enquiries about programmes, volunteering, partnerships and community initiatives.", type: "paragraph", order: 3 },
  ],
  privacy: [
    { section: "Page heading", label: "Page eyebrow", key: "hero-eyebrow", value: "Privacy", type: "eyebrow", order: 1 },
    { section: "Page heading", label: "Page title", key: "hero-title", value: "How personal information should be handled.", type: "heading", order: 2 },
    { section: "Page heading", label: "Page introduction", key: "hero-intro", value: "This draft notice should be reviewed and approved before publication. ROHO will collect personal information only for stated purposes.", type: "paragraph", order: 3 },
  ],
  header: [
    { section: "Brand", label: "Header logo", key: "logo-image", value: "Main ROHO logo", type: "image", image: "/roho-main-logo.png", order: 1 },
  ],
  footer: [
    { section: "Brand", label: "Footer logo", key: "logo-image", value: "Main ROHO logo", type: "image", image: "/roho-main-logo.png", order: 1 },
    { section: "Description", label: "Footer description", key: "description", value: "An independent non-profit initiative working to preserve cultural heritage, strengthen community participation and advance inclusive, sustainable development.", type: "paragraph", order: 2 },
  ],
};

export async function GET(request: Request) {
  const page = new URL(request.url).searchParams.get("page");
  try {
    const saved = await prisma.contentBlock.findMany({
      where: page ? { page } : undefined,
      orderBy: [{ page: "asc" }, { section: "asc" }, { order: "asc" }],
    });
    if (!page) return NextResponse.json(saved);
    const savedByKey = new Map(saved.map((block) => [block.key, block]));
    const fallback = (defaults[page] ?? []).map((item) => ({
      id: undefined,
      page,
      section: item.section,
      label: item.label,
      key: item.key,
      value: item.value,
      type: item.type,
      link: item.link ?? null,
      image: item.image ?? null,
      visible: true,
      order: item.order,
      updatedAt: null,
    }));
    const resultByKey = new Map<string, (typeof fallback)[number] | (typeof saved)[number]>();
    for (const block of fallback) resultByKey.set(block.key, block);
    for (const block of saved) resultByKey.set(block.key, block);
    return NextResponse.json(Array.from(resultByKey.values()).sort((a, b) => a.order - b.order));
  } catch {
    const fallback = (defaults[page ?? ""] ?? []).map((item) => ({ id: undefined, page: page ?? "", section: item.section, label: item.label, key: item.key, value: item.value, type: item.type, link: item.link ?? null, image: item.image ?? null, visible: true, order: item.order }));
    return NextResponse.json(fallback);
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.page || !body.key || !body.label) {
    return NextResponse.json({ error: "Page, key and label are required" }, { status: 400 });
  }
  try {
    const block = await prisma.contentBlock.upsert({
      where: { page_key: { page: body.page, key: body.key } },
      update: {
        section: body.section ?? "General",
        label: body.label,
        value: body.value ?? "",
        type: body.type ?? "text",
        link: body.link || null,
        image: body.image || null,
        visible: body.visible !== false,
        order: Number(body.order ?? 0),
      },
      create: {
        page: body.page,
        section: body.section ?? "General",
        label: body.label,
        key: body.key,
        value: body.value ?? "",
        type: body.type ?? "text",
        link: body.link || null,
        image: body.image || null,
        visible: body.visible !== false,
        order: Number(body.order ?? 0),
      },
    });
    return NextResponse.json(block);
  } catch {
    return NextResponse.json({ error: "Unable to save content block" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const id = new URL(request.url).searchParams.get("id");
  const page = new URL(request.url).searchParams.get("page");
  const key = new URL(request.url).searchParams.get("key");
  if (!id && (!page || !key)) return NextResponse.json({ error: "Missing block id or page/key" }, { status: 400 });
  try {
    if (id) {
      await prisma.contentBlock.update({ where: { id }, data: { visible: false } }).catch(() => undefined);
    } else if (page && key) {
      const fallback = defaults[page]?.find((item) => item.key === key);
      await prisma.contentBlock.upsert({
        where: { page_key: { page, key } },
        update: { visible: false },
        create: {
          page,
          key,
          label: fallback?.label ?? key,
          section: fallback?.section ?? "General",
          value: fallback?.value ?? "",
          type: fallback?.type ?? "text",
          link: fallback?.link ?? null,
          image: fallback?.image ?? null,
          visible: false,
          order: fallback?.order ?? 0,
        },
      });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to remove content block" }, { status: 500 });
  }
}
