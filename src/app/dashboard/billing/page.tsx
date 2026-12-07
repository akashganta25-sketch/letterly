"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, CreditCard, ExternalLink, AlertCircle } from "lucide-react";
import { PricingCalculator } from "@/components/PricingCalculator";

export default function BillingPage() {
  const [plan, setPlan] = useState("starter");
  const [sent, setSent] = useState(0);
  const [subscriptionStatus, setSubscriptionStatus] = useState("inactive");
  const [hasPolarCustomer, setHasPolarCustomer] = useState(false);
  const [polarConfigured, setPolarConfigured] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("checkout") === "success") {
      setMessage("Payment successful! Your Letterly subscription is now active.");
    } else if (params.get("checkout") === "canceled") {
      setError("Checkout was canceled. Your current plan has not changed.");
    }

    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user) {
          setPlan(d.user.plan);
          setSent(d.user.emailsSentThisMonth || 0);
          setSubscriptionStatus(d.user.subscriptionStatus || "inactive");
          setHasPolarCustomer(Boolean(d.user.hasPolarCustomer));
          setPolarConfigured(Boolean(d.user.polarConfigured));
        }
      });
  }, []);

  const handleSelectPlan = async (planId: string, billing: "monthly" | "yearly") => {
    setBusy(true);
    setMessage("");
    setError("");
    try {
      const res = await fetch("/api/polar/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planId, billingCycle: billing }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not start Polar checkout");
        setBusy(false);
        return;
      }
      if (data.mode === "polar" && data.url) {
        window.location.href = data.url;
        return;
      }
      setPlan(planId);
      setMessage(data.message || `Plan updated to ${planId.toUpperCase()} (${billing}).`);
    } catch {
      setError("Network error while connecting to Polar billing.");
    } finally {
      setBusy(false);
    }
  };

  const openPortal = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/polar/portal", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to open Polar customer portal");
        setBusy(false);
        return;
      }
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setError("Network error opening customer portal.");
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold tracking-tight">Billing & Plan</h1>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                subscriptionStatus === "active" || subscriptionStatus === "trialing"
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                  : "bg-[var(--secondary)] text-[var(--muted-foreground)]"
              }`}
            >
              {subscriptionStatus === "inactive" ? "No active subscription" : subscriptionStatus}
            </span>
          </div>
          <p className="text-[14px] text-[var(--muted-foreground)] mt-0.5">
            You have sent <strong>{sent.toLocaleString()}</strong> emails this billing month. Powered by Polar.sh (global tax & VAT handled automatically).
          </p>
        </div>

        {hasPolarCustomer && polarConfigured && (
          <button
            onClick={openPortal}
            disabled={busy}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3.5 text-[13px] font-medium hover:bg-[var(--secondary)] cursor-pointer"
          >
            <CreditCard className="h-3.5 w-3.5" />
            Manage billing in Polar
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {!polarConfigured && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-[13px] text-amber-800 dark:text-amber-300">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>
            <strong>Polar.sh Checkout is ready:</strong> Add <code>POLAR_ACCESS_TOKEN</code>,{" "}
            <code>POLAR_WEBHOOK_SECRET</code>, and your <code>POLAR_PRODUCT_*</code> IDs to Vercel Environment
            Variables to collect live global payments.
          </span>
        </div>
      )}

      {message && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-[13px] text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-[13px] text-red-700 dark:text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <PricingCalculator currentPlanId={plan} onSelectPlan={handleSelectPlan} />
    </div>
  );
}
