import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PLANS } from "@/lib/plans";

export async function PATCH(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const plan = String(body.plan || user.plan);
  const billingCycle = body.billingCycle === "yearly" ? "yearly" : "monthly";

  if (!PLANS.some((p) => p.id === plan)) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: { plan, billingCycle },
  });

  return NextResponse.json({
    plan: updated.plan,
    billingCycle: updated.billingCycle,
  });
}
