import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  return NextResponse.json({ newsletter: user.newsletters[0] ?? null });
}

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  const updated = await prisma.newsletter.update({
    where: { id: newsletter.id },
    data: {
      name: body.name !== undefined ? String(body.name).trim() : newsletter.name,
      description: body.description !== undefined ? String(body.description).trim() : newsletter.description,
      fromName: body.fromName !== undefined ? String(body.fromName).trim() : newsletter.fromName,
      fromEmail: body.fromEmail !== undefined ? String(body.fromEmail).trim() : newsletter.fromEmail,
      themeId: body.themeId !== undefined ? String(body.themeId) : newsletter.themeId,
      headingFont: body.headingFont !== undefined ? String(body.headingFont) : newsletter.headingFont,
      doubleOptIn: body.doubleOptIn !== undefined ? Boolean(body.doubleOptIn) : newsletter.doubleOptIn,
      welcomeEmailEnabled:
        body.welcomeEmailEnabled !== undefined ? Boolean(body.welcomeEmailEnabled) : newsletter.welcomeEmailEnabled,
      customDomain: body.customDomain !== undefined ? (String(body.customDomain).trim() || null) : newsletter.customDomain,
    },
  });

  return NextResponse.json({ newsletter: updated });
}
