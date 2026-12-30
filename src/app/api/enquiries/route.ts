import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    return NextResponse.json(await prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } }));
  } catch {
    return NextResponse.json([]);
  }
}

export async function PATCH(request: Request) {
  const body = await request.json();
  try {
    return NextResponse.json(await prisma.enquiry.update({ where: { id: body.id }, data: { status: body.status } }));
  } catch {
    return NextResponse.json({ error: "Unable to update enquiry" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const form = await request.formData();
  try {
    await prisma.enquiry.create({
      data: {
        name: String(form.get("name") ?? ""),
        email: String(form.get("email") ?? ""),
        phone: String(form.get("phone") ?? "") || null,
        organisation: String(form.get("organisation") ?? "") || null,
        reason: String(form.get("reason") ?? ""),
        message: String(form.get("message") ?? ""),
        consent: form.get("consent") === "on",
      },
    });
  } catch {
    return NextResponse.redirect(new URL("/contact?status=error", request.url));
  }
  return NextResponse.redirect(new URL("/contact?status=sent", request.url));
}
