import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { validateEmailHygiene } from "@/lib/email";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "No newsletter" }, { status: 400 });

  const body = await request.json();
  const csvText = String(body.csv || "");
  const source = String(body.source || "csv");

  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  let imported = 0;
  let skipped = 0;
  const reasons: Array<{ email: string; reason: string }> = [];

  for (let i = 0; i < lines.length; i++) {
    const cols = lines[i].split(",").map((c) => c.trim().replace(/^"|"$/g, ""));
    const email = (cols[0] || "").toLowerCase();
    // Skip header row
    if (i === 0 && (email === "email" || email === "email_address" || !email.includes("@"))) {
      continue;
    }
    const firstName = cols[1] || null;
    const company = cols[2] || null;

    const check = validateEmailHygiene(email);
    if (!check.valid) {
      skipped++;
      reasons.push({ email, reason: check.reason || "Invalid" });
      continue;
    }

    await prisma.contact.upsert({
      where: {
        newsletterId_email: {
          newsletterId: newsletter.id,
          email,
        },
      },
      update: {
        firstName: firstName ?? undefined,
        company: company ?? undefined,
      },
      create: {
        newsletterId: newsletter.id,
        email,
        firstName,
        company,
        status: "active",
        tagsJson: JSON.stringify([`import:${source}`]),
        fieldsJson: JSON.stringify({ source }),
      },
    });
    imported++;
  }

  return NextResponse.json({
    ok: true,
    imported,
    skipped,
    reasons: reasons.slice(0, 10),
  });
}
