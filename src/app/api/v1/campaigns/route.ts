import { NextResponse } from "next/server";
import { authenticateApiKey } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const user = await authenticateApiKey(request);
  if (!user) return NextResponse.json({ error: "Invalid or missing Bearer API key" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ data: [] });

  const campaigns = await prisma.campaign.findMany({
    where: { newsletterId: newsletter.id },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({
    data: campaigns.map((c) => ({
      id: c.id,
      subject: c.subject,
      preview_text: c.previewText,
      status: c.status,
      sent_at: c.sentAt,
      scheduled_for: c.scheduledFor,
      stats: {
        sent: c.totalSent,
        delivered: c.totalDelivered,
        opened: c.totalOpened,
        clicked: c.totalClicked,
        bounced: c.totalBounced,
      },
    })),
  });
}

export async function POST(request: Request) {
  const user = await authenticateApiKey(request);
  if (!user) return NextResponse.json({ error: "Invalid or missing Bearer API key" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "No newsletter" }, { status: 400 });

  const body = await request.json();
  const subject = String(body.subject || "Untitled issue").trim();
  const previewText = String(body.preview_text || body.previewText || "").trim();
  const slug = `${subject.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Math.random().toString(36).slice(2, 6)}`;

  const blocks = Array.isArray(body.blocks)
    ? body.blocks
    : [
        { id: "b1", type: "h1", content: subject },
        { id: "b2", type: "paragraph", content: String(body.content || "Draft created via MailCheap API.") },
      ];

  const campaign = await prisma.campaign.create({
    data: {
      newsletterId: newsletter.id,
      subject,
      previewText,
      slug,
      blocksJson: JSON.stringify(blocks),
      status: "draft",
    },
  });

  return NextResponse.json({ id: campaign.id, subject: campaign.subject, status: campaign.status }, { status: 201 });
}
