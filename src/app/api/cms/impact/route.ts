import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    return NextResponse.json(await prisma.impactRecord.findMany({ orderBy: { createdAt: "desc" } }));
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(request: Request) {
  const body = await request.json();
  try {
    const record = await prisma.impactRecord.create({ data: { title: body.title, value: body.value, period: body.period, verification: body.verification, published: body.published === true } });
    return NextResponse.json(record, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save impact record" }, { status: 500 });
  }
}
