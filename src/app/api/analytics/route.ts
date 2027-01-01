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
    return NextResponse.json({ error: "Unable to record analytics event" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const requestedDays = Number(searchParams.get("days") ?? 30);
  const days = Number.isFinite(requestedDays) ? Math.min(Math.max(requestedDays, 1), 366) : 30;
  const today = new Date();
  const defaultTo = today.toISOString().slice(0, 10);
  const defaultFromDate = new Date(today);
  defaultFromDate.setUTCDate(defaultFromDate.getUTCDate() - (days - 1));
  const startDate = from ?? defaultFromDate.toISOString().slice(0, 10);
  const endDate = to ?? defaultTo;
  const isDate = (value: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  };

  if (!isDate(startDate) || !isDate(endDate) || startDate > endDate) {
    return NextResponse.json({ error: "Choose a valid date range" }, { status: 400 });
  }

  const start = new Date(`${startDate}T00:00:00.000Z`);
  const end = new Date(`${endDate}T00:00:00.000Z`);
  const rangeDays = Math.floor((end.getTime() - start.getTime()) / 86_400_000) + 1;
  if (rangeDays > 366) {
    return NextResponse.json({ error: "Date ranges are limited to 366 days" }, { status: 400 });
  }
  const endExclusive = new Date(end.getTime() + 86_400_000);

  try {
    const events = await prisma.analyticsEvent.findMany({
      where: { createdAt: { gte: start, lt: endExclusive } },
      orderBy: { createdAt: "desc" },
      select: {
        visitorId: true,
        path: true,
        referrer: true,
        device: true,
        browser: true,
        os: true,
        createdAt: true,
      },
    });
    const grouped = new Map<string, number>();
    for (let i = 0; i < rangeDays; i++) {
      const date = new Date(start);
      date.setUTCDate(start.getUTCDate() + i);
      grouped.set(date.toISOString().slice(0, 10), 0);
    }
    const visitors = new Set<string>();
    const paths = new Map<string, number>();
    const devices = new Map<string, number>();
    const browsers = new Map<string, number>();
    const operatingSystems = new Map<string, number>();
    const referrers = new Map<string, number>();
    for (const event of events) {
      visitors.add(event.visitorId);
      const key = event.createdAt.toISOString().slice(0, 10);
      grouped.set(key, (grouped.get(key) ?? 0) + 1);
      paths.set(event.path, (paths.get(event.path) ?? 0) + 1);
      devices.set(event.device ?? "Other", (devices.get(event.device ?? "Other") ?? 0) + 1);
      browsers.set(event.browser ?? "Other", (browsers.get(event.browser ?? "Other") ?? 0) + 1);
      operatingSystems.set(event.os ?? "Other", (operatingSystems.get(event.os ?? "Other") ?? 0) + 1);
      let referrer = "Direct";
      if (event.referrer) {
        try {
          referrer = new URL(event.referrer).hostname || "Direct";
        } catch {
          referrer = "Other";
        }
      }
      referrers.set(referrer, (referrers.get(referrer) ?? 0) + 1);
    }
    return NextResponse.json({
      totalViews: events.length,
      uniqueVisitors: visitors.size,
      from: startDate,
      to: endDate,
      daysWithActivity: Array.from(grouped.values()).filter((views) => views > 0).length,
      chart: Array.from(grouped, ([date, views]) => ({ date, views })),
      topPages: Array.from(paths, ([path, views]) => ({ path, views })).sort((a, b) => b.views - a.views).slice(0, 8),
      devices: Array.from(devices, ([name, views]) => ({ name, views })).sort((a, b) => b.views - a.views),
      browsers: Array.from(browsers, ([name, views]) => ({ name, views })).sort((a, b) => b.views - a.views),
      operatingSystems: Array.from(operatingSystems, ([name, views]) => ({ name, views })).sort((a, b) => b.views - a.views),
      referrers: Array.from(referrers, ([name, views]) => ({ name, views })).sort((a, b) => b.views - a.views).slice(0, 8),
      recentEvents: events.slice(0, 20).map((event) => ({
        path: event.path,
        device: event.device ?? "Other",
        browser: event.browser ?? "Other",
        createdAt: event.createdAt,
      })),
    });
  } catch {
    return NextResponse.json({ error: "Unable to load analytics for this date range" }, { status: 500 });
  }
}
