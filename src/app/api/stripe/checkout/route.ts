import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PLANS, getPlanById } from "@/lib/plans";
import { buildLineItem, getStripe, isStripeConfigured } from "@/lib/stripe";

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

  if (!isStripeConfigured()) {
    // Allow local testing without Stripe keys by updating DB directly and informing the UI
    await prisma.user.update({
      where: { id: user.id },
      data: { plan: plan.id, billingCycle },
    });
    return NextResponse.json({
      mode: "demo",
      plan: plan.id,
      billingCycle,
      message:
        "Switched plan locally (STRIPE_SECRET_KEY is not set in .env yet — add it to redirect to live Stripe Checkout).",
    });
  }

  try {
    const stripe = getStripe();
    let customerId = user.stripeCustomerId;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        metadata: { userId: user.id },
      });
      customerId = customer.id;
      await prisma.user.update({
        where: { id: user.id },
        data: { stripeCustomerId: customerId },
      });
    }

    const origin =
      process.env.APP_URL ||
      request.headers.get("origin") ||
      "http://localhost:3005";

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: customerId,
      line_items: [buildLineItem(plan, billingCycle)],
      allow_promotion_codes: true,
      success_url: `${origin}/dashboard/billing?checkout=success&plan=${plan.id}`,
      cancel_url: `${origin}/dashboard/billing?checkout=canceled`,
      metadata: {
        userId: user.id,
        planId: plan.id,
        billingCycle,
      },
      subscription_data: {
        metadata: {
          userId: user.id,
          planId: plan.id,
          billingCycle,
        },
      },
    });

    return NextResponse.json({ mode: "stripe", url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create Stripe checkout session" },
      { status: 500 }
    );
  }
}
