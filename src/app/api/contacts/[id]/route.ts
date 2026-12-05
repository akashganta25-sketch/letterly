import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const existing = await prisma.contact.findFirst({
    where: { id, newsletterId: newsletter.id },
  });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  const updated = await prisma.contact.update({
    where: { id },
    data: {
      status: body.status !== undefined ? String(body.status) : existing.status,
      firstName: body.firstName !== undefined ? String(body.firstName) : existing.firstName,
      company: body.company !== undefined ? String(body.company) : existing.company,
      tagsJson: Array.isArray(body.tags) ? JSON.stringify(body.tags) : existing.tagsJson,
    },
  });

  return NextResponse.json({ contact: updated });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.contact.deleteMany({
    where: { id, newsletterId: newsletter.id },
  });

  return NextResponse.json({ ok: true });
}
