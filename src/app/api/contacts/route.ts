import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { validateEmailHygiene } from "@/lib/email";

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ contacts: [], counts: {} });

  const url = new URL(request.url);
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();
  const status = url.searchParams.get("status") || "all";

  const allContacts = await prisma.contact.findMany({
    where: { newsletterId: newsletter.id },
    orderBy: { subscribedAt: "desc" },
  });

  const filtered = allContacts.filter((c) => {
    if (status !== "all" && c.status !== status) return false;
    if (q) {
      const hay = `${c.email} ${c.firstName || ""} ${c.company || ""} ${c.tagsJson}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const counts = {
    all: allContacts.length,
    active: allContacts.filter((c) => c.status === "active").length,
    cleaned: allContacts.filter((c) => c.status === "cleaned").length,
    unsubscribed: allContacts.filter((c) => c.status === "unsubscribed").length,
    bounced: allContacts.filter((c) => c.status === "bounced").length,
  };

  return NextResponse.json({ contacts: filtered, counts });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "No newsletter" }, { status: 400 });

  const body = await request.json();
  const email = String(body.email || "").trim().toLowerCase();
  const check = validateEmailHygiene(email);
  if (!check.valid) {
    return NextResponse.json({ error: check.reason || "Invalid email" }, { status: 400 });
  }

  const tags = Array.isArray(body.tags)
    ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
    : typeof body.tags === "string"
      ? body.tags.split(",").map((t: string) => t.trim()).filter(Boolean)
      : [];

  const contact = await prisma.contact.upsert({
    where: {
      newsletterId_email: {
        newsletterId: newsletter.id,
        email,
      },
    },
    update: {
      firstName: body.firstName ? String(body.firstName).trim() : undefined,
      company: body.company ? String(body.company).trim() : undefined,
      tagsJson: JSON.stringify(tags),
      status: "active",
    },
    create: {
      newsletterId: newsletter.id,
      email,
      firstName: body.firstName ? String(body.firstName).trim() : null,
      company: body.company ? String(body.company).trim() : null,
      tagsJson: JSON.stringify(tags),
      status: "active",
    },
  });

  return NextResponse.json({ contact }, { status: 201 });
}
