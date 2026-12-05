"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PricingCalculator } from "@/components/PricingCalculator";

export default function BillingPage() {
  const [plan, setPlan] = useState("starter");
  const [sent, setSent] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) {
          setPlan(d.user.plan);
          setSent(d.user.emailsSentThisMonth || 0);
        }
      });
  }, []);

  const handleSwitch = async (planId: string, billing: "monthly" | "yearly") => {
    const res = await fetch("/api/billing", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: planId, billingCycle: billing }),
    });
    if (res.ok) {
      setPlan(planId);
      setMessage(`Plan updated to ${planId.toUpperCase()} (${billing}).`);
      setTimeout(() => setMessage(""), 4000);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Billing & Plan</h1>
        <p className="text-[14px] text-[var(--muted-foreground)] mt-0.5">
          You have sent <strong>{sent.toLocaleString()}</strong> emails this billing month. Switch tiers anytime.
        </p>
      </div>

      {message && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-[13px] text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4" />
          <span>{message}</span>
        </div>
      )}

      <PricingCalculator currentPlanId={plan} onSelectPlan={handleSwitch} />
    </div>
  );
}
