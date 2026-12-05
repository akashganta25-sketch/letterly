import React from "react";
import Link from "next/link";
import { Check, X, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const ROWS = [
  { subs: "4,000 subscribers", letterly: "$19", beehiiv: "$109", mailcheap: "$75", kit: "$79", savings: "83%" },
  { subs: "10,000 subscribers", letterly: "$19", beehiiv: "$109", mailcheap: "$135", kit: "$119", savings: "83%" },
  { subs: "25,000 subscribers", letterly: "$39", beehiiv: "$299", mailcheap: "$265", kit: "$239", savings: "87%" },
  { subs: "50,000 subscribers", letterly: "$79", beehiiv: "$499", mailcheap: "$540", kit: "$379", savings: "84%" },
  { subs: "100,000 subscribers", letterly: "$79", beehiiv: "$599", mailcheap: "$800", kit: "$679", savings: "87%" },
];

export default function ComparePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-5xl px-4 sm:px-6 py-16 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Letterly vs beehiiv, MailCheap & Kit
          </h1>
          <p className="mt-3 text-[16px] text-[var(--muted-foreground)]">
            Other tools bill you for dormant subscribers. Letterly bills you only for the emails you send.
          </p>
        </div>

        <div className="surface-card rounded-2xl overflow-hidden border border-[var(--border)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead className="border-b border-[var(--border)] bg-[var(--site)] text-[12px] uppercase tracking-wider text-[var(--muted-foreground)]">
                <tr>
                  <th className="px-5 py-3.5">List size (weekly send)</th>
                  <th className="px-5 py-3.5 text-[var(--foreground)]">Letterly</th>
                  <th className="px-5 py-3.5">beehiiv</th>
                  <th className="px-5 py-3.5">MailCheap</th>
                  <th className="px-5 py-3.5">Kit</th>
                  <th className="px-5 py-3.5">You save</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {ROWS.map((r) => (
                  <tr key={r.subs} className="hover:bg-[var(--site)]/60">
                    <td className="px-5 py-3.5 font-medium">{r.subs}</td>
                    <td className="px-5 py-3.5 font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                      {r.letterly}/mo
                    </td>
                    <td className="px-5 py-3.5 text-[var(--muted-foreground)] line-through tabular-nums">{r.beehiiv}/mo</td>
                    <td className="px-5 py-3.5 text-[var(--muted-foreground)] line-through tabular-nums">{r.mailcheap}/mo</td>
                    <td className="px-5 py-3.5 text-[var(--muted-foreground)] line-through tabular-nums">{r.kit}/mo</td>
                    <td className="px-5 py-3.5 font-semibold text-emerald-600 dark:text-emerald-400">Up to {r.savings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div id="beehiiv" className="surface-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold">Why switch from beehiiv?</h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Pay per email sent instead of paying $109–$599/mo for unengaged subscribers.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Native AI Agent MCP server + full REST API included on the $19 Starter tier.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Zero &ldquo;Powered by&rdquo; footer badge on every plan.</span>
              </li>
            </ul>
          </div>

          <div id="mailcheap" className="surface-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold">Why switch from MailCheap?</h2>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>75%+ cheaper at every tier, with automatic list hygiene instead of surprise overage bills.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Built-in SEO newsletter website with 8 themes—no third-party blog needed.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                <span>No bloated legacy drag-and-drop builder or hidden contact-count fees.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/sign-up"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--primary)] px-6 text-[14px] font-medium text-[var(--primary-foreground)] hover:opacity-90"
          >
            Import your CSV in 60 seconds
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
