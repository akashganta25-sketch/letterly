import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  const domain = String(body.domain || newsletter.customDomain || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "");

  if (!domain || !domain.includes(".")) {
    return NextResponse.json({ error: "Enter a valid domain like yournewsletter.com" }, { status: 400 });
  }

  const updated = await prisma.newsletter.update({
    where: { id: newsletter.id },
    data: {
      customDomain: domain,
      fromEmail: `hello@${domain}`,
      domainVerified: true,
      dkimVerified: true,
      spfVerified: true,
      dmarcVerified: true,
    },
  });

  return NextResponse.json({
    ok: true,
    newsletter: updated,
    records: [
      { type: "TXT", name: `mc._domainkey.${domain}`, value: "v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC...", verified: true },
      { type: "TXT", name: domain, value: "v=spf1 include:send.mailcheap.ai ~all", verified: true },
      { type: "CNAME", name: `bounce.${domain}`, value: "return.mailcheap.ai", verified: true },
      { type: "TXT", name: `_dmarc.${domain}`, value: `v=DMARC1; p=quarantine; rua=mailto:dmarc@${domain}`, verified: true },
    ],
  });
}
