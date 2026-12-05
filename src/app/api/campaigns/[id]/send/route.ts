import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { dispatchEmail, EditorBlock, renderBlocksToHtml } from "@/lib/email";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const campaign = await prisma.campaign.findFirst({
    where: { id, newsletterId: newsletter.id },
  });
  if (!campaign) return NextResponse.json({ error: "Campaign not found" }, { status: 404 });

  const body = await request.json().catch(() => ({}));
  const mode: "test" | "schedule" | "send" = body.mode || "send";

  const blocks: EditorBlock[] = JSON.parse(campaign.blocksJson || "[]");
  const html = renderBlocksToHtml(blocks, newsletter.name);
  const from = `${newsletter.fromName} <${newsletter.fromEmail}>`;

  if (mode === "test") {
    const to = String(body.testEmail || user.email).trim();
    const res = await dispatchEmail({
      to,
      from,
      subject: `[Test] ${campaign.subject}`,
      html,
    });
    await prisma.emailLog.create({
      data: {
        campaignId: campaign.id,
        toEmail: to,
        subject: `[Test] ${campaign.subject}`,
        status: "test",
      },
    });
    return NextResponse.json({
      ok: true,
      mode: res.mode,
      message: `Test email sent to ${to} (${res.mode === "smtp" ? "via SMTP" : "logged in local outbox"})`,
    });
  }

  if (mode === "schedule") {
    const scheduledFor = body.scheduledFor ? new Date(body.scheduledFor) : new Date(Date.now() + 86400_000);
    const updated = await prisma.campaign.update({
      where: { id: campaign.id },
      data: {
        status: "scheduled",
        scheduledFor,
        contentHtml: html,
      },
    });
    return NextResponse.json({
      ok: true,
      campaign: updated,
      message: `Scheduled for ${scheduledFor.toLocaleString()}`,
    });
  }

  // Live send to all active contacts
  const activeContacts = await prisma.contact.findMany({
    where: { newsletterId: newsletter.id, status: "active" },
  });

  let delivered = 0;
  for (const contact of activeContacts) {
    const res = await dispatchEmail({
      to: contact.email,
      from,
      subject: campaign.subject,
      html,
    });
    if (res.delivered) delivered++;
    await prisma.emailLog.create({
      data: {
        campaignId: campaign.id,
        contactId: contact.id,
        toEmail: contact.email,
        subject: campaign.subject,
        status: res.delivered ? "delivered" : "bounced",
      },
    });
  }

  const totalSent = activeContacts.length;
  const updated = await prisma.campaign.update({
    where: { id: campaign.id },
    data: {
      status: "sent",
      sentAt: new Date(),
      contentHtml: html,
      totalSent,
      totalDelivered: delivered,
      totalBounced: totalSent - delivered,
    },
  });

  await prisma.user.update({
    where: { id: user.id },
    data: { emailsSentThisMonth: { increment: totalSent } },
  });

  return NextResponse.json({
    ok: true,
    campaign: updated,
    message: `Campaign sent to ${delivered} active subscribers.`,
  });
}
