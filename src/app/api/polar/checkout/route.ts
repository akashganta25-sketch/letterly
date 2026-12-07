import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PLANS, getPlanById } from "@/lib/plans";
import { getPolarProductId, isPolarConfigured, polarRequest } from "@/lib/polar";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const planId = String(body.plan || "starter");
  const billingCycle: "monthly" | "yearly" = body.billingCycle === "yearly" ? "yearly" : "monthly";

  if (!PLANS.some((p) => p.id === planId)) {
    return NextResponse.json({ error: "Invalid plan selected" }, { status: 400 });
  }

  const plan = getPlanById(planId);

  if (!isPolarConfigured()) {
    await prisma.user.update({
      where: { id: user.id },
      data: { plan: plan.id, billingCycle },
    });
    return NextResponse.json({
      mode: "demo",
      plan: plan.id,
      billingCycle,
      message:
        "Switched plan locally (add POLAR_ACCESS_TOKEN and POLAR_PRODUCT_* IDs in Vercel to redirect to live Polar.sh Checkout).",
    });
  }

  const productId = getPolarProductId(plan.id, billingCycle);
  if (!productId) {
    return NextResponse.json(
      {
        error: `Missing Polar product ID for ${plan.name} (${billingCycle}). Set POLAR_PRODUCT_${plan.id.toUpperCase()}_${billingCycle.toUpperCase()} in Vercel.`,
      },
      { status: 400 }
    );
  }

  try {
    const origin =
      process.env.APP_URL ||
      request.headers.get("origin") ||
      "https://letterly-mail.vercel.app";

    const checkout = await polarRequest<{ id: string; url: string }>("/checkouts/", {
      method: "POST",
      body: JSON.stringify({
        products: [productId],
        customer_email: user.email,
        customer_name: user.name,
        success_url: `${origin}/dashboard/billing?checkout=success&plan=${plan.id}`,
        metadata: {
          userId: user.id,
          planId: plan.id,
          billingCycle,
        },
      }),
    });

    return NextResponse.json({ mode: "polar", url: checkout.url, id: checkout.id });
  } catch (err) {
    console.error("Polar checkout error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create Polar checkout session" },
      { status: 500 }
    );
  }
}
