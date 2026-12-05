import React from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { DashboardShell } from "@/components/DashboardShell";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/sign-in");
  }

  const newsletter = user.newsletters[0] ?? null;

  return (
    <DashboardShell
      user={{ id: user.id, name: user.name, email: user.email, plan: user.plan }}
      newsletter={newsletter ? { id: newsletter.id, name: newsletter.name, slug: newsletter.slug } : null}
    >
      {children}
    </DashboardShell>
  );
}
