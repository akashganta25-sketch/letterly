import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { EditorBlock, renderBlocksToHtml } from "@/lib/email";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const campaign = await prisma.campaign.findFirst({
    where: { id, newsletterId: newsletter.id },
  });

  if (!campaign) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ campaign });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const existing = await prisma.campaign.findFirst({
    where: { id, newsletterId: newsletter.id },
  });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  const blocks: EditorBlock[] | undefined = Array.isArray(body.blocks) ? body.blocks : undefined;

  const updated = await prisma.campaign.update({
    where: { id },
    data: {
      subject: body.subject !== undefined ? String(body.subject) : existing.subject,
      previewText: body.previewText !== undefined ? String(body.previewText) : existing.previewText,
      isPublicWeb: body.isPublicWeb !== undefined ? Boolean(body.isPublicWeb) : existing.isPublicWeb,
      blocksJson: blocks ? JSON.stringify(blocks) : existing.blocksJson,
      contentHtml: blocks ? renderBlocksToHtml(blocks, newsletter.name) : existing.contentHtml,
      status: body.status !== undefined ? String(body.status) : existing.status,
      scheduledFor: body.scheduledFor !== undefined ? (body.scheduledFor ? new Date(body.scheduledFor) : null) : existing.scheduledFor,
    },
  });

  return NextResponse.json({ campaign: updated });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.campaign.deleteMany({
    where: { id, newsletterId: newsletter.id },
  });

  return NextResponse.json({ ok: true });
}
