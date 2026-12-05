import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const existing = await prisma.automation.findFirst({
    where: { id, newsletterId: newsletter.id },
  });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  const updated = await prisma.automation.update({
    where: { id },
    data: {
      name: body.name !== undefined ? String(body.name) : existing.name,
      status: body.status !== undefined ? String(body.status) : existing.status,
      stepsJson: Array.isArray(body.steps) ? JSON.stringify(body.steps) : existing.stepsJson,
    },
  });

  return NextResponse.json({ automation: updated });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.automation.deleteMany({
    where: { id, newsletterId: newsletter.id },
  });

  return NextResponse.json({ ok: true });
}
