import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PricingCalculator } from "@/components/PricingCalculator";

interface CompetitorData {
  slug: string;
  name: string;
  savingsPct: string;
  theirPriceAt10k: string;
  theirPriceAt50k: string;
  headline: string;
  subheadline: string;
  painPoints: string[];
  migrationTime: string;
}

const COMPETITORS: Record<string, CompetitorData> = {
  beehiiv: {
    slug: "beehiiv",
    name: "beehiiv",
    savingsPct: "83%",
    theirPriceAt10k: "$109/mo",
    theirPriceAt50k: "$499/mo",
    headline: "Run your newsletter 83% cheaper than beehiiv",
    subheadline:
      "beehiiv charges you for every dormant subscriber on your list. Letterly only charges for the emails you actually send—starting at $19/mo with every feature included.",
    painPoints: [
      "Pay $19/mo for 20,000 emails instead of $109/mo on beehiiv for 10,000 subscribers.",
      "Automatic list cleanup pauses dormant readers so you never waste money or hurt deliverability.",
      "Built-in MCP server (/api/mcp) & REST API included on Starter—no enterprise upgrade required.",
      "Zero 'Powered by' footer badge on every plan.",
    ],
    migrationTime: "60 seconds",
  },
  mailcheap: {
    slug: "mailcheap",
    name: "MailCheap",
    savingsPct: "75%",
    theirPriceAt10k: "$135/mo",
    theirPriceAt50k: "$540/mo",
    headline: "Switch from MailCheap to Letterly in 60 seconds",
    subheadline:
      "Keep a fast, modern newsletter workflow with 8 handcrafted themes, visual automations, automatic hygiene filtering, and native AI agent support.",
    painPoints: [
      "Simple email-volume pricing starting at $19/mo with zero hidden overage fees.",
      "1-click CSV import automatically filters out gmial.com typos, disposable inboxes, and spam traps.",
      "Every issue gets an SEO-friendly public web page out of the box.",
      "Connect Claude, ChatGPT, or Cursor directly via our native MCP endpoint.",
    ],
    migrationTime: "60 seconds",
  },
  substack: {
    slug: "substack",
    name: "Substack",
    savingsPct: "100% of your revenue",
    theirPriceAt10k: "10% revenue cut",
    theirPriceAt50k: "10% revenue cut",
    headline: "Own your audience, domain & revenue—unlike Substack",
    subheadline:
      "Stop giving away 10% of your paid newsletter revenue and fighting a social feed algorithm. Letterly gives you full ownership from $19/mo flat.",
    painPoints: [
      "0% revenue share—keep 100% of what you earn with Stripe.",
      "Full custom domain with DKIM, SPF, and DMARC so you own your sender reputation.",
      "Visual welcome automations, tags, segments, and REST API access included.",
      "Clean, distraction-free reading experience with 8 customizable themes.",
    ],
    migrationTime: "60 seconds",
  },
  kit: {
    slug: "kit",
    name: "Kit",
    savingsPct: "75%",
    theirPriceAt10k: "$119/mo",
    theirPriceAt50k: "$379/mo",
    headline: "Run your newsletter up to 75% cheaper than Kit",
    subheadline:
      "Get visual automations, tags, segments, a hosted newsletter website, and AI agent MCP tools without paying $119–$379/mo as your list grows.",
    painPoints: [
      "Store unlimited subscribers for free—only pay for the emails you send.",
      "Built-in SEO newsletter website with 8 themes included at no extra cost.",
      "Visual automations with wait steps and open/click conditional branches.",
      "Native REST API & MCP server included on the $19 Starter plan.",
    ],
    migrationTime: "60 seconds",
  },
};

export function generateStaticParams() {
  return Object.keys(COMPETITORS).map((competitor) => ({ competitor }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ competitor: string }>;
}): Promise<Metadata> {
  const { competitor } = await params;
  const data = COMPETITORS[competitor.toLowerCase()];
  if (!data) return { title: "Compare · Letterly" };
  return {
    title: `Letterly vs ${data.name} · ${data.headline}`,
    description: data.subheadline,
  };
}

export default async function CompetitorComparePage({
  params,
}: {
  params: Promise<{ competitor: string }>;
}) {
  const { competitor } = await params;
  const data = COMPETITORS[competitor.toLowerCase()];
  if (!data) notFound();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-5xl px-4 sm:px-6 py-16 w-full space-y-14">
        <section className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-[12px] font-medium mb-4">
            Letterly vs {data.name}
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
            {data.headline}
          </h1>
          <p className="mt-4 text-[16px] text-[var(--muted-foreground)] leading-relaxed">
            {data.subheadline}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/sign-up"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--primary)] px-6 text-[14px] font-medium text-[var(--primary-foreground)] hover:opacity-90"
            >
              Switch from {data.name} now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/migrate/${data.slug === "kit" ? "beehiiv" : data.slug}`}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-5 text-[14px] font-medium hover:bg-[var(--secondary)]"
            >
              See {data.migrationTime} migration guide
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="surface-card rounded-2xl p-6">
            <p className="text-[12px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
              At 10,000 subscribers
            </p>
            <div className="mt-3 flex items-baseline gap-4">
              <span className="text-3xl font-semibold text-emerald-600 dark:text-emerald-400">$19/mo</span>
              <span className="text-lg text-[var(--muted-foreground)] line-through">{data.theirPriceAt10k} on {data.name}</span>
            </div>
          </div>
          <div className="surface-card rounded-2xl p-6">
            <p className="text-[12px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
              At 50,000 subscribers
            </p>
            <div className="mt-3 flex items-baseline gap-4">
              <span className="text-3xl font-semibold text-emerald-600 dark:text-emerald-400">$79/mo</span>
              <span className="text-lg text-[var(--muted-foreground)] line-through">{data.theirPriceAt50k} on {data.name}</span>
            </div>
          </div>
        </section>

        <section className="surface-card rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight mb-5">
            Why creators move from {data.name} to Letterly
          </h2>
          <ul className="space-y-3 text-[15px]">
            {data.painPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-3">
                <Check className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <PricingCalculator />
        </section>
      </main>
      <Footer />
    </div>
  );
}
