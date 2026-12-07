"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, Download, ArrowRight, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const TYPO_DOMAINS = new Set([
  "gmial.com",
  "gamil.com",
  "gmal.com",
  "gnail.com",
  "hotmial.com",
  "yaho.com",
  "outlok.com",
  "icoud.com",
]);

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "10minutemail.com",
  "tempmail.com",
  "throwaway.email",
  "yopmail.com",
  "trashmail.com",
]);

interface CleanReport {
  clean: string[];
  removed: Array<{ line: string; reason: string }>;
}

export default function FreeListCleanerPage() {
  const [input, setInput] = useState(
    "sofia@hey.com\nmarc@fastmail.com\ntypo@gmial.com\nspam@mailinator.com\nnoreply@company.com\nsofia@hey.com\nmei@icloud.com"
  );
  const [report, setReport] = useState<CleanReport | null>(null);

  const runCleaner = () => {
    const seen = new Set<string>();
    const clean: string[] = [];
    const removed: Array<{ line: string; reason: string }> = [];

    const lines = input
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    for (const raw of lines) {
      const email = raw.split(",")[0].trim().replace(/^"|"$/g, "").toLowerCase();
      if (email === "email" || email === "email_address") continue;

      const match = /^[^\s@]+@([^\s@]+\.[^\s@]{2,})$/.exec(email);
      if (!match) {
        removed.push({ line: email, reason: "Invalid syntax" });
        continue;
      }
      if (seen.has(email)) {
        removed.push({ line: email, reason: "Duplicate" });
        continue;
      }
      const domain = match[1];
      if (TYPO_DOMAINS.has(domain)) {
        removed.push({ line: email, reason: `Typo domain (${domain})` });
        continue;
      }
      if (DISPOSABLE_DOMAINS.has(domain)) {
        removed.push({ line: email, reason: `Disposable inbox (${domain})` });
        continue;
      }
      if (email.startsWith("noreply@") || email.startsWith("no-reply@") || email.startsWith("abuse@")) {
        removed.push({ line: email, reason: "Role/trap address" });
        continue;
      }

      seen.add(email);
      clean.push(email);
    }

    setReport({ clean, removed });
  };

  const downloadCsv = () => {
    if (!report) return;
    const csv = "email\n" + report.clean.join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cleaned-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-4xl px-4 sm:px-6 py-16 w-full space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--secondary)] px-3 py-1 text-[12px] font-medium mb-4">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Free tool · Runs 100% in your browser
          </div>
          <h1 className="text-4xl font-semibold tracking-tight">
            Free Newsletter Email List Cleaner
          </h1>
          <p className="mt-3 text-[15px] text-[var(--muted-foreground)]">
            Strip out duplicates, typos like <code>gmial.com</code>, disposable inboxes, and role addresses before
            importing—protect your deliverability in 5 seconds.
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6 space-y-4">
          <label className="block text-[13px] font-medium">
            Paste emails or CSV rows (one per line):
          </label>
          <textarea
            rows={7}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5 font-mono text-[13px]"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[12px] text-[var(--muted-foreground)]">
              Zero server upload — your subscriber list never leaves your browser.
            </span>
            <button
              type="button"
              onClick={runCleaner}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-[14px] font-medium text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer"
            >
              Clean my list
            </button>
          </div>
        </div>

        {report && (
          <div className="surface-card rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-5 text-[14px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" /> {report.clean.length} clean emails
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
                  <AlertTriangle className="h-4 w-4" /> {report.removed.length} removed
                </span>
              </div>
              <button
                type="button"
                onClick={downloadCsv}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3.5 text-[13px] font-medium hover:bg-[var(--secondary)] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Download clean CSV
              </button>
            </div>

            {report.removed.length > 0 && (
              <div>
                <p className="text-[12.5px] font-medium text-[var(--muted-foreground)] mb-2">Removed addresses:</p>
                <ul className="space-y-1 text-[13px] font-mono">
                  {report.removed.map((r, i) => (
                    <li key={i} className="text-[var(--muted-foreground)]">
                      <span className="text-[var(--foreground)]">{r.line}</span> — {r.reason}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-xl bg-[var(--site)] border border-[var(--border)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-[13.5px]">
                <p className="font-semibold">Stop paying for dormant subscribers.</p>
                <p className="text-[var(--muted-foreground)]">
                  Import your cleaned list into Letterly and run your newsletter up to 83% cheaper than beehiiv.
                </p>
              </div>
              <Link
                href="/sign-up"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-foreground)] shrink-0"
              >
                Import to Letterly
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
