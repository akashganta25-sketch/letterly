"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import {
  PLANS,
  PLAN_FEATURES,
  getPlanPrice,
  getCostPerThousand,
  getCompetitorComparison,
} from "@/lib/plans";

export function PricingCalculator({
  currentPlanId,
  onSelectPlan,
}: {
  currentPlanId?: string;
  onSelectPlan?: (planId: string, billing: "monthly" | "yearly") => void;
}) {
  const initialIndex = currentPlanId ? Math.max(0, PLANS.findIndex((p) => p.id === currentPlanId)) : 0;
  const [index, setIndex] = useState(initialIndex);
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const plan = PLANS[index];
  const price = getPlanPrice(plan, billing);
  const cpm = getCostPerThousand(plan, billing);
  const comp = getCompetitorComparison(plan);

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <p className="text-[13px] font-medium text-[var(--muted-foreground)]">Emails a month</p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums">
              {plan.emailsPerMonth.toLocaleString()}
            </span>
            <span className="text-[13px] text-[var(--muted-foreground)]">
              For up to {plan.subscribers.toLocaleString()} subscribers
            </span>
          </div>
        </div>

        <div className="inline-flex items-center rounded-xl bg-[var(--secondary)] p-1 self-start">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition-all cursor-pointer ${
              billing === "monthly"
                ? "bg-[var(--card)] text-[var(--foreground)] shadow-xs"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-all cursor-pointer ${
              billing === "yearly"
                ? "bg-[var(--card)] text-[var(--foreground)] shadow-xs"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            Yearly
            <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              2 months free
            </span>
          </button>
        </div>
      </div>

      {/* Tier selector pills / slider */}
      <div className="mt-6">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {PLANS.map((tier, i) => {
            const active = i === index;
            const tierPrice = getPlanPrice(tier, billing);
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`flex flex-col items-center rounded-xl border px-3 py-2.5 transition-all cursor-pointer ${
                  active
                    ? "border-[var(--foreground)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--secondary)]"
                }`}
              >
                <span className="text-[13px] font-semibold tabular-nums">${tierPrice}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    active ? "opacity-80" : "text-[var(--muted-foreground)]"
                  }`}
                >
                  {tier.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Plan Summary */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-xl border border-[var(--border)] bg-[var(--site)] p-5">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-semibold">{plan.name}</span>
            <span className="rounded-full bg-[var(--secondary)] px-2.5 py-0.5 text-[12px] text-[var(--muted-foreground)] tabular-nums">
              ${cpm} per 1,000 emails
            </span>
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-4xl font-semibold tracking-tight tabular-nums">${price}</span>
            <span className="text-[14px] text-[var(--muted-foreground)]">/ month</span>
          </div>
          <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">
            {billing === "yearly"
              ? `Billed $${price * 12} yearly (2 months free)`
              : "Billed monthly · Cancel anytime"}
          </p>

          <div className="mt-5">
            {onSelectPlan ? (
              <button
                type="button"
                onClick={() => onSelectPlan(plan.id, billing)}
                className="w-full inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 text-[14px] font-medium text-[var(--primary-foreground)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                {currentPlanId === plan.id ? "Current plan" : `Switch to ${plan.name}`}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <Link
                href="/sign-up"
                className="w-full inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 text-[14px] font-medium text-[var(--primary-foreground)] hover:opacity-90 transition-opacity"
              >
                Get started with {plan.name}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          <div className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-4 text-[12px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--muted-foreground)]">vs beehiiv (${comp.beehiiv}/mo)</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {comp.beehiivSavings}% cheaper
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--muted-foreground)]">vs Mailchimp (${comp.mailchimp}/mo)</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {comp.mailchimpSavings}% cheaper
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--muted-foreground)]">vs Ghost (${comp.ghost}/mo)</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {comp.ghostSavings}% cheaper
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-[13px] font-medium text-[var(--muted-foreground)] mb-3.5">
            Every plan includes every feature — zero paywalled basics:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {PLAN_FEATURES.map((feat) => (
              <div
                key={feat}
                className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[13px]"
              >
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12px] text-[var(--muted-foreground)]">
            No &ldquo;Powered by&rdquo; badge at the bottom of your emails. On every plan.
          </p>
        </div>
      </div>
    </div>
  );
}
