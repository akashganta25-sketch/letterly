import Stripe from "stripe";
import { PlanTier } from "./plans";

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY.trim().length > 0);
}

let cachedStripe: Stripe | null = null;

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  if (!cachedStripe) {
    cachedStripe = new Stripe(key);
  }
  return cachedStripe;
}

export function getOptionalPriceId(planId: string, billingCycle: "monthly" | "yearly"): string | null {
  const envKey = `STRIPE_PRICE_${planId.toUpperCase()}_${billingCycle.toUpperCase()}`;
  const val = process.env[envKey];
  return val && val.trim().length > 0 ? val.trim() : null;
}

export function buildLineItem(
  plan: PlanTier,
  billingCycle: "monthly" | "yearly"
): Stripe.Checkout.SessionCreateParams.LineItem {
  const existingPriceId = getOptionalPriceId(plan.id, billingCycle);
  if (existingPriceId) {
    return { price: existingPriceId, quantity: 1 };
  }

  // Yearly = 10 months billed once per year (2 months free)
  const unitAmountCents =
    billingCycle === "yearly" ? plan.monthlyPrice * 10 * 100 : plan.monthlyPrice * 100;

  return {
    quantity: 1,
    price_data: {
      currency: "usd",
      unit_amount: unitAmountCents,
      recurring: {
        interval: billingCycle === "yearly" ? "year" : "month",
      },
      product_data: {
        name: `MailCheap ${plan.name} (${plan.emailsPerMonth.toLocaleString()} emails/mo)`,
        description: `Up to ${plan.subscribers.toLocaleString()} subscribers · Every feature included · No Powered by badge`,
      },
    },
  };
}
