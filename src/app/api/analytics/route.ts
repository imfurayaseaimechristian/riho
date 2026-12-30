import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.visitorId || !body.path) {
    return NextResponse.json({ error: "Invalid analytics event" }, { status: 400 });
  }
  try {
    await prisma.analyticsEvent.create({
      data: {
        visitorId: String(body.visitorId).slice(0, 100),
        path: String(body.path).slice(0, 500),
        referrer: body.referrer ? String(body.referrer).slice(0, 500) : null,
        country: null,
        device: body.device ? String(body.device).slice(0, 30) : null,
        browser: body.browser ? String(body.browser).slice(0, 30) : null,
        os: body.os ? String(body.os).slice(0, 30) : null,
      },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const days = Math.min(Math.max(Number(searchParams.get("days") ?? 30), 1), 365);
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (days - 1));

  try {
    const events = await prisma.analyticsEvent.findMany({
      where: { createdAt: { gte: start } },
      orderBy: { createdAt: "desc" },
    });
    const grouped = new Map<string, number>();
    for (let i = 0; i < days; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      grouped.set(date.toISOString().slice(0, 10), 0);
    }
    const visitors = new Set<string>();
    const paths = new Map<string, number>();
    const devices = new Map<string, number>();
    const browsers = new Map<string, number>();
    for (const event of events) {
      visitors.add(event.visitorId);
      const key = event.createdAt.toISOString().slice(0, 10);
      grouped.set(key, (grouped.get(key) ?? 0) + 1);
      paths.set(event.path, (paths.get(event.path) ?? 0) + 1);
      devices.set(event.device ?? "Other", (devices.get(event.device ?? "Other") ?? 0) + 1);
      browsers.set(event.browser ?? "Other", (browsers.get(event.browser ?? "Other") ?? 0) + 1);
    }
    return NextResponse.json({
      totalViews: events.length,
      uniqueVisitors: visitors.size,
      chart: Array.from(grouped, ([date, views]) => ({ date, views })),
      topPages: Array.from(paths, ([path, views]) => ({ path, views })).sort((a, b) => b.views - a.views).slice(0, 8),
      devices: Array.from(devices, ([name, views]) => ({ name, views })),
      browsers: Array.from(browsers, ([name, views]) => ({ name, views })),
    });
  } catch {
    return NextResponse.json({ totalViews: 0, uniqueVisitors: 0, chart: [], topPages: [], devices: [], browsers: [] });
  }
}
