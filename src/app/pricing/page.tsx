import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PricingCalculator } from "@/components/PricingCalculator";

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-5xl px-4 sm:px-6 py-16 w-full">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Pick how many emails you send
          </h1>
          <p className="mt-3 text-[16px] text-[var(--muted-foreground)]">
            Every plan has every feature. Pay yearly and get <strong>2 months free</strong>.
          </p>
        </div>

        <PricingCalculator />

        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold tracking-tight mb-6">Questions about billing</h2>
          <div className="space-y-4 text-[14px]">
            {[
              {
                q: "What counts as an email?",
                a: "Every email MailCheap sends for you: issues, tests, and welcome/confirmation emails. An issue sent to 1,000 subscribers is 1,000 emails. Counts reset monthly.",
              },
              {
                q: "What counts as a subscriber?",
                a: "A contact who actively receives your issues. Unconfirmed, unsubscribed, bounced, or auto-cleaned dormant contacts stay in your database for free.",
              },
              {
                q: "What happens if I go over my monthly emails?",
                a: "Signups and confirmation emails keep working. New broadcasts pause until you upgrade or your next billing cycle starts.",
              },
              {
                q: "Can I cancel or switch plans anytime?",
                a: "Yes. Upgrade, downgrade, or cancel in one click from the Billing page in your dashboard.",
              },
            ].map((item) => (
              <div key={item.q} className="surface-card rounded-xl p-5">
                <h3 className="font-semibold text-[15px]">{item.q}</h3>
                <p className="mt-1.5 text-[var(--muted-foreground)] leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
