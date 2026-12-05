import { NextResponse } from "next/server";
import { authenticateApiKey } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { validateEmailHygiene } from "@/lib/email";

export async function GET(request: Request) {
  const user = await authenticateApiKey(request);
  if (!user) return NextResponse.json({ error: "Invalid or missing Bearer API key" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ data: [] });

  const contacts = await prisma.contact.findMany({
    where: { newsletterId: newsletter.id },
    orderBy: { subscribedAt: "desc" },
    take: 100,
  });

  return NextResponse.json({
    data: contacts.map((c) => ({
      id: c.id,
      email: c.email,
      first_name: c.firstName,
      company: c.company,
      status: c.status,
      tags: JSON.parse(c.tagsJson || "[]"),
      subscribed_at: c.subscribedAt,
    })),
  });
}

export async function POST(request: Request) {
  const user = await authenticateApiKey(request);
  if (!user) return NextResponse.json({ error: "Invalid or missing Bearer API key" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "No newsletter found" }, { status: 400 });

  const body = await request.json();
  const email = String(body.email || "").trim().toLowerCase();
  const check = validateEmailHygiene(email);
  if (!check.valid) {
    return NextResponse.json({ error: check.reason || "Invalid email" }, { status: 400 });
  }

  const tags = Array.isArray(body.tags) ? body.tags : [];
  const contact = await prisma.contact.upsert({
    where: { newsletterId_email: { newsletterId: newsletter.id, email } },
    update: {
      firstName: body.first_name ?? body.firstName ?? undefined,
      company: body.company ?? undefined,
      status: "active",
    },
    create: {
      newsletterId: newsletter.id,
      email,
      firstName: body.first_name ?? body.firstName ?? null,
      company: body.company ?? null,
      tagsJson: JSON.stringify(tags),
      status: "active",
    },
  });

  return NextResponse.json(
    {
      id: contact.id,
      email: contact.email,
      status: contact.status,
      subscribed_at: contact.subscribedAt,
    },
    { status: 201 }
  );
}
