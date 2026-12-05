"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Save } from "lucide-react";
import { NEWSLETTER_THEMES } from "@/lib/themes";

interface Newsletter {
  id: string;
  name: string;
  slug: string;
  description: string;
  fromName: string;
  fromEmail: string;
  themeId: string;
  doubleOptIn: boolean;
  welcomeEmailEnabled: boolean;
}

export default function NewslettersSettingsPage() {
  const [nl, setNl] = useState<Newsletter | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/newsletters")
      .then((r) => r.json())
      .then((d) => setNl(d.newsletter));
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nl) return;
    setSaving(true);
    const res = await fetch("/api/newsletters", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nl),
    });
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
    setSaving(false);
  };

  if (!nl) return <div className="p-8 text-[14px] text-[var(--muted-foreground)]">Loading settings...</div>;

  return (
    <form onSubmit={save} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Newsletter & Website</h1>
          <p className="text-[14px] text-[var(--muted-foreground)] mt-0.5">
            Customize your sender identity, signup behavior, and public website theme.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/n/${nl.slug}`}
            target="_blank"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3.5 text-[13px] font-medium hover:bg-[var(--secondary)]"
          >
            Open public site
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-[13px] text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4" /> Newsletter settings saved and live on /n/{nl.slug}.
        </div>
      )}

      {/* Identity */}
      <div className="surface-card rounded-2xl p-6 space-y-4">
        <h2 className="text-[15px] font-semibold">Identity & Signup Options</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[12px] font-medium mb-1.5">Newsletter name</label>
            <input
              value={nl.name}
              onChange={(e) => setNl({ ...nl, name: e.target.value })}
              className="w-full h-10 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium mb-1.5">From name</label>
            <input
              value={nl.fromName}
              onChange={(e) => setNl({ ...nl, fromName: e.target.value })}
              className="w-full h-10 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[14px]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[12px] font-medium mb-1.5">Description</label>
            <textarea
              rows={2}
              value={nl.description}
              onChange={(e) => setNl({ ...nl, description: e.target.value })}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-[14px]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-6 pt-2 text-[13.5px]">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={nl.doubleOptIn}
              onChange={(e) => setNl({ ...nl, doubleOptIn: e.target.checked })}
              className="rounded"
            />
            <span>Double opt-in confirmation</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={nl.welcomeEmailEnabled}
              onChange={(e) => setNl({ ...nl, welcomeEmailEnabled: e.target.checked })}
              className="rounded"
            />
            <span>Send welcome email automatically</span>
          </label>
        </div>
      </div>

      {/* 8 Themes Selector */}
      <div className="surface-card rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="text-[15px] font-semibold">Website & Email Theme</h2>
          <p className="text-[13px] text-[var(--muted-foreground)]">
            Pick one of 8 handcrafted themes. Instantly updates your public archive at /n/{nl.slug}.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {NEWSLETTER_THEMES.map((t) => {
            const active = nl.themeId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setNl({ ...nl, themeId: t.id })}
                className={`rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                  active ? "border-[var(--foreground)] ring-2 ring-[var(--foreground)]/20" : "border-[var(--border)]"
                }`}
              >
                <div className="h-20 p-3 flex flex-col justify-between" style={{ background: t.light.bg, color: t.light.text }}>
                  <span className="text-[12px] font-semibold">{nl.name}</span>
                  <span
                    className="self-start rounded px-1.5 py-0.5 text-[9px] font-medium"
                    style={{ background: t.light.accent, color: t.light.accentFg }}
                  >
                    Subscribe
                  </span>
                </div>
                <div className="flex items-center justify-between bg-[var(--card)] px-3 py-2 text-[12.5px] font-medium">
                  <span>{t.name}</span>
                  {active && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </form>
  );
}
