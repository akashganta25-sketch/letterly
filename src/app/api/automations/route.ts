import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ automations: [] });

  const automations = await prisma.automation.findMany({
    where: { newsletterId: newsletter.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ automations });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const newsletter = user.newsletters[0];
  if (!newsletter) return NextResponse.json({ error: "No newsletter" }, { status: 400 });

  const body = await request.json();
  const name = String(body.name || "New automation").trim();
  const triggerType = String(body.triggerType || "subscriber_joined");
  const steps = Array.isArray(body.steps)
    ? body.steps
    : [
        { id: "s1", type: "trigger", label: "When someone joins the newsletter" },
        { id: "s2", type: "email", label: "Email 1 · right away", subject: `Welcome to ${newsletter.name}` },
        { id: "s3", type: "wait", label: "Wait 2 days", days: 2 },
        {
          id: "s4",
          type: "condition",
          label: "If they opened the email before",
          yesLabel: "Email 2: Top resources",
          noLabel: "Email 2: In case you missed it",
        },
      ];

  const automation = await prisma.automation.create({
    data: {
      newsletterId: newsletter.id,
      name,
      triggerType,
      status: "active",
      stepsJson: JSON.stringify(steps),
    },
  });

  return NextResponse.json({ automation }, { status: 201 });
}
