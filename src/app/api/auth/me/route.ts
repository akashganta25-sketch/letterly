import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { isPolarConfigured } from "@/lib/polar";
import { isStripeConfigured } from "@/lib/stripe";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ user: null }, { status: 200 });
  }
  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      plan: user.plan,
      billingCycle: user.billingCycle,
      emailsSentThisMonth: user.emailsSentThisMonth,
      subscriptionStatus: user.subscriptionStatus,
      hasPolarCustomer: Boolean(user.polarCustomerId),
      polarConfigured: isPolarConfigured(),
      hasStripeCustomer: Boolean(user.stripeCustomerId),
      stripeConfigured: isStripeConfigured(),
      newsletters: user.newsletters,
    },
  });
}
