import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Upload } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const GUIDES: Record<string, { name: string; exportPath: string; steps: string[] }> = {
  beehiiv: {
    name: "beehiiv",
    exportPath: "Audience → Subscribers → Export CSV",
    steps: [
      "In beehiiv, open Audience → Subscribers and click Export CSV.",
      "Sign up for Letterly and open Dashboard → Contacts → Import CSV.",
      "Select 'beehiiv' and paste or upload your CSV. Letterly automatically removes typos, duplicates, and spam traps.",
      "Optionally attach your custom domain in Dashboard → Domains with our guided DKIM, SPF, and DMARC records.",
    ],
  },
  mailcheap: {
    name: "MailCheap",
    exportPath: "Contacts → Export CSV",
    steps: [
      "Export your subscriber list as a CSV from Contacts.",
      "Create your Letterly workspace and open Dashboard → Contacts → Import CSV.",
      "Select 'MailCheap' and import—hygiene filtering runs automatically in seconds.",
      "Pick one of Letterly's 8 themes in Dashboard → Newsletters and publish your next issue.",
    ],
  },
  substack: {
    name: "Substack",
    exportPath: "Settings → Exports → Create new export",
    steps: [
      "In Substack, go to Settings → Exports and download your subscriber CSV.",
      "Open Letterly → Dashboard → Contacts → Import CSV and select 'Substack'.",
      "Your list imports cleanly with automatic bounce/typo protection.",
      "Publish your archive at your own custom domain with 0% revenue share.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(GUIDES).map((competitor) => ({ competitor }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ competitor: string }>;
}): Promise<Metadata> {
  const { competitor } = await params;
  const g = GUIDES[competitor.toLowerCase()];
  if (!g) return { title: "Migrate · Letterly" };
  return {
    title: `Migrate from ${g.name} to Letterly in 60 seconds`,
    description: `Step-by-step guide to move your newsletter subscribers from ${g.name} to Letterly without losing deliverability.`,
  };
}

export default async function MigratePage({
  params,
}: {
  params: Promise<{ competitor: string }>;
}) {
  const { competitor } = await params;
  const guide = GUIDES[competitor.toLowerCase()];
  if (!guide) notFound();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 py-16 w-full space-y-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--secondary)] px-3 py-1 text-[12px] font-medium mb-4">
            <Upload className="h-3.5 w-3.5" /> 60-second migration
          </div>
          <h1 className="text-4xl font-semibold tracking-tight">
            Migrate from {guide.name} to Letterly
          </h1>
          <p className="mt-3 text-[15px] text-[var(--muted-foreground)]">
            Export path in {guide.name}: <code className="rounded bg-[var(--secondary)] px-1.5 py-0.5">{guide.exportPath}</code>
          </p>
        </div>

        <div className="space-y-4">
          {guide.steps.map((step, i) => (
            <div key={i} className="surface-card rounded-2xl p-5 flex items-start gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-[13px] font-semibold text-[var(--primary-foreground)]">
                {i + 1}
              </span>
              <p className="text-[15px] leading-relaxed pt-0.5">{step}</p>
            </div>
          ))}
        </div>

        <div className="surface-card rounded-2xl p-6 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" /> Stepped warmup protects your sender reputation automatically
          </div>
          <div>
            <Link
              href="/sign-up"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--primary)] px-6 text-[14px] font-medium text-[var(--primary-foreground)] hover:opacity-90"
            >
              Start your free migration
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
