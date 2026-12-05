import { NextResponse } from "next/server";
import { authenticateApiKey } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const TOOLS = [
  {
    name: "create_campaign",
    description: "Create a new draft newsletter campaign.",
    inputSchema: {
      type: "object",
      properties: {
        subject: { type: "string" },
        preview_text: { type: "string" },
        content: { type: "string" },
      },
      required: ["subject"],
    },
  },
  {
    name: "schedule_campaign",
    description: "Schedule an existing draft campaign for a specific ISO timestamp.",
    inputSchema: {
      type: "object",
      properties: {
        campaign_id: { type: "string" },
        scheduled_for: { type: "string" },
      },
      required: ["campaign_id", "scheduled_for"],
    },
  },
  {
    name: "get_campaign_report",
    description: "Get open rate, click rate, and delivery metrics for recent campaigns.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "import_contacts",
    description: "Add one or more subscribers to your newsletter.",
    inputSchema: {
      type: "object",
      properties: {
        emails: { type: "array", items: { type: "string" } },
      },
      required: ["emails"],
    },
  },
];

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const id = body.id ?? 1;
  const method = body.method;

  if (method === "initialize") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        serverInfo: { name: "mailcheap-mcp", version: "1.0.0" },
        capabilities: { tools: {} },
      },
    });
  }

  if (method === "tools/list") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: { tools: TOOLS },
    });
  }

  if (method === "tools/call") {
    const user = await authenticateApiKey(request);
    if (!user) {
      return NextResponse.json(
        { jsonrpc: "2.0", id, error: { code: -32001, message: "Unauthorized: provide Bearer mc_live_... API key" } },
        { status: 401 }
      );
    }
    const newsletter = user.newsletters[0];
    const toolName = body.params?.name;
    const args = body.params?.arguments || {};

    if (toolName === "create_campaign" && newsletter) {
      const subject = String(args.subject || "Untitled issue");
      const campaign = await prisma.campaign.create({
        data: {
          newsletterId: newsletter.id,
          subject,
          previewText: String(args.preview_text || ""),
          slug: `${subject.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Math.random().toString(36).slice(2, 6)}`,
          blocksJson: JSON.stringify([
            { id: "b1", type: "h1", content: subject },
            { id: "b2", type: "paragraph", content: String(args.content || "") },
          ]),
          status: "draft",
        },
      });
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify({ ok: true, campaign_id: campaign.id, subject: campaign.subject }) }] },
      });
    }

    if (toolName === "schedule_campaign" && newsletter) {
      const updated = await prisma.campaign.update({
        where: { id: String(args.campaign_id) },
        data: { status: "scheduled", scheduledFor: new Date(String(args.scheduled_for)) },
      });
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify({ ok: true, id: updated.id, scheduled_for: updated.scheduledFor }) }] },
      });
    }

    if (toolName === "get_campaign_report" && newsletter) {
      const campaigns = await prisma.campaign.findMany({
        where: { newsletterId: newsletter.id },
        orderBy: { updatedAt: "desc" },
        take: 5,
      });
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                campaigns.map((c) => ({
                  id: c.id,
                  subject: c.subject,
                  status: c.status,
                  sent: c.totalSent,
                  open_rate: c.totalDelivered ? `${((c.totalOpened / c.totalDelivered) * 100).toFixed(1)}%` : "0%",
                  click_rate: c.totalDelivered ? `${((c.totalClicked / c.totalDelivered) * 100).toFixed(1)}%` : "0%",
                }))
              ),
            },
          ],
        },
      });
    }

    if (toolName === "import_contacts" && newsletter) {
      const emails: string[] = Array.isArray(args.emails) ? args.emails : [];
      let count = 0;
      for (const e of emails) {
        const cleaned = String(e).trim().toLowerCase();
        if (!cleaned.includes("@")) continue;
        await prisma.contact.upsert({
          where: { newsletterId_email: { newsletterId: newsletter.id, email: cleaned } },
          update: { status: "active" },
          create: { newsletterId: newsletter.id, email: cleaned, status: "active", tagsJson: JSON.stringify(["mcp"]) },
        });
        count++;
      }
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify({ ok: true, imported: count }) }] },
      });
    }
  }

  return NextResponse.json({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } }, { status: 400 });
}
