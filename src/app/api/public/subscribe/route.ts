import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { validateEmailHygiene } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const slug = String(body.slug || "").trim().toLowerCase();
    const email = String(body.email || "").trim().toLowerCase();
    const firstName = body.firstName ? String(body.firstName).trim() : null;

    const check = validateEmailHygiene(email);
    if (!check.valid) {
      return NextResponse.json({ error: check.reason || "Invalid email address." }, { status: 400 });
    }

    const newsletter = await prisma.newsletter.findUnique({ where: { slug } });
    if (!newsletter) {
      return NextResponse.json({ error: "Newsletter not found." }, { status: 404 });
    }

    const contact = await prisma.contact.upsert({
      where: {
        newsletterId_email: {
          newsletterId: newsletter.id,
          email,
        },
      },
      update: {
        status: "active",
        firstName: firstName ?? undefined,
      },
      create: {
        newsletterId: newsletter.id,
        email,
        firstName,
        status: "active",
        tagsJson: JSON.stringify(["website"]),
        fieldsJson: JSON.stringify({ source: "public_page" }),
      },
    });

    return NextResponse.json(
      {
        ok: true,
        contact: { id: contact.id, email: contact.email, status: contact.status },
        message: newsletter.doubleOptIn
          ? "Subscribed! Check your inbox for a confirmation email."
          : "You're subscribed!",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Public subscribe error:", err);
    return NextResponse.json({ error: "Unable to subscribe right now." }, { status: 500 });
  }
}
