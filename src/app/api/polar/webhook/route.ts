import crypto from "crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function verifyStandardWebhookSignature(
  rawBody: string,
  headers: Headers,
  secret: string
): boolean {
  const webhookId = headers.get("webhook-id");
  const webhookTimestamp = headers.get("webhook-timestamp");
  const webhookSignature = headers.get("webhook-signature");
  if (!webhookId || !webhookTimestamp || !webhookSignature) return false;

  const cleanSecret = secret.startsWith("whsec_") ? secret.slice(6) : secret;
  const secretBytes = Buffer.from(cleanSecret, "base64");
  const signedPayload = `${webhookId}.${webhookTimestamp}.${rawBody}`;
  const expected = crypto.createHmac("sha256", secretBytes).update(signedPayload).digest("base64");

  const candidates = webhookSignature.split(" ");
  for (const part of candidates) {
    const [, sig] = part.split(",");
    if (sig && sig.length === expected.length) {
      try {
        if (crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
          return true;
        }
      } catch {
        // continue checking other versions
      }
    }
  }
  return false;
}

export async function POST(request: Request) {
  const rawBody = await request.text();
  const secret = process.env.POLAR_WEBHOOK_SECRET;

  if (!secret) {
    return NextResponse.json({ error: "POLAR_WEBHOOK_SECRET is not configured" }, { status: 400 });
  }

  if (!verifyStandardWebhookSignature(rawBody, request.headers, secret)) {
    return NextResponse.json({ error: "Invalid Polar webhook signature" }, { status: 400 });
  }

  try {
    const event = JSON.parse(rawBody);
    const type: string = event.type || "";
    const data = event.data || {};
    const metadata = data.metadata || {};
    const userId: string | undefined = metadata.userId;
    const planId: string | undefined = metadata.planId;
    const billingCycle: string | undefined = metadata.billingCycle;
    const customerId: string | undefined = data.customer_id || data.customer?.id;
    const subscriptionId: string | undefined =
      type.startsWith("subscription.") ? data.id : data.subscription_id;

    if (
      type === "subscription.created" ||
      type === "subscription.active" ||
      type === "subscription.updated" ||
      type === "order.paid"
    ) {
      const status = data.status === "canceled" || data.status === "revoked" ? "canceled" : "active";
      if (userId) {
        await prisma.user.update({
          where: { id: userId },
          data: {
            ...(planId ? { plan: planId } : {}),
            ...(billingCycle === "yearly" || billingCycle === "monthly" ? { billingCycle } : {}),
            ...(customerId ? { polarCustomerId: customerId } : {}),
            ...(subscriptionId ? { polarSubscriptionId: subscriptionId } : {}),
            subscriptionStatus: status,
          },
        });
      } else if (customerId) {
        await prisma.user.updateMany({
          where: { polarCustomerId: customerId },
          data: {
            ...(planId ? { plan: planId } : {}),
            ...(billingCycle === "yearly" || billingCycle === "monthly" ? { billingCycle } : {}),
            ...(subscriptionId ? { polarSubscriptionId: subscriptionId } : {}),
            subscriptionStatus: status,
          },
        });
      }
    } else if (type === "subscription.canceled" || type === "subscription.revoked") {
      if (customerId) {
        await prisma.user.updateMany({
          where: { polarCustomerId: customerId },
          data: { subscriptionStatus: "canceled" },
        });
      } else if (userId) {
        await prisma.user.update({
          where: { id: userId },
          data: { subscriptionStatus: "canceled" },
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Polar webhook processing error:", err);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
