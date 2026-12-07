import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { isPolarConfigured, polarRequest } from "@/lib/polar";

export async function POST() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!isPolarConfigured()) {
    return NextResponse.json({ error: "POLAR_ACCESS_TOKEN is not configured yet." }, { status: 400 });
  }

  if (!user.polarCustomerId) {
    return NextResponse.json(
      { error: "No Polar customer record found for this account yet. Subscribe to a plan first." },
      { status: 400 }
    );
  }

  try {
    const session = await polarRequest<{ customer_portal_url: string }>("/customer-sessions/", {
      method: "POST",
      body: JSON.stringify({
        customer_id: user.polarCustomerId,
      }),
    });

    return NextResponse.json({ url: session.customer_portal_url });
  } catch (err) {
    console.error("Polar portal error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to open Polar customer portal" },
      { status: 500 }
    );
  }
}
