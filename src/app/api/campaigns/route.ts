import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ campaigns: [] });

  const campaigns = await prisma.campaign.findMany({
    where: { newsletterId: newsletter.id },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({ campaigns });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "No newsletter found" }, { status: 400 });

  const body = await request.json().catch(() => ({}));
  const subject = String(body.subject || "Untitled issue").trim();
  const previewText = String(body.previewText || "").trim();
  const slugBase = subject
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "issue";
  const slug = `${slugBase}-${Math.random().toString(36).slice(2, 6)}`;

  const defaultBlocks = body.blocks || [
    { id: "b1", type: "h1", content: subject },
    { id: "b2", type: "paragraph", content: "Hi friend," },
  ];

  const campaign = await prisma.campaign.create({
    data: {
      newsletterId: newsletter.id,
      subject,
      previewText,
      slug,
      blocksJson: JSON.stringify(defaultBlocks),
      status: "draft",
      isPublicWeb: true,
    },
  });

  return NextResponse.json({ campaign }, { status: 201 });
}
