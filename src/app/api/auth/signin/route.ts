import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, verifyPassword } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    const user = await prisma.user.findUnique({
      where: { email },
      include: { newsletters: true },
    });

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    await createSession(user.id);

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        plan: user.plan,
        billingCycle: user.billingCycle,
        emailsSentThisMonth: user.emailsSentThisMonth,
        newsletter: user.newsletters[0] ?? null,
      },
    });
  } catch (err) {
    console.error("Signin error:", err);
    return NextResponse.json({ error: "Failed to sign in." }, { status: 500 });
  }
}
