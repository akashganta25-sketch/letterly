"use client";

import React, { useState } from "react";
import {
  PenLine,
  CalendarClock,
  BarChart3,
  Globe,
  GitBranch,
  Monitor,
  Smartphone,
  Send,
  Eye,
  FlaskConical,
  Check,
  Sparkles,
  Mail,
  Clock,
  Split,
} from "lucide-react";

type DemoTab = "write" | "schedule" | "stats" | "website" | "automations";

export function HeroProductDemo() {
  const [tab, setTab] = useState<DemoTab>("write");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [subject, setSubject] = useState("3 startups that grew over 1,000%");
  const [preview, setPreview] = useState("A Tesla app, an AI chat tool and a wedding video plugin.");
  const [selectedDay, setSelectedDay] = useState("Sun");
  const [selectedTime, setSelectedTime] = useState("9:00 AM");

  const tabs: Array<{ id: DemoTab; label: string; icon: React.ReactNode }> = [
    { id: "write", label: "Write", icon: <PenLine className="h-3.5 w-3.5" /> },
    { id: "schedule", label: "Schedule", icon: <CalendarClock className="h-3.5 w-3.5" /> },
    { id: "stats", label: "Stats", icon: <BarChart3 className="h-3.5 w-3.5" /> },
    { id: "website", label: "Website", icon: <Globe className="h-3.5 w-3.5" /> },
    { id: "automations", label: "Automations", icon: <GitBranch className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="mt-10">
      {/* Tab pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 mb-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all cursor-pointer ${
              tab === t.id
                ? "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-xs"
                : "bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--border)] hover:text-[var(--foreground)]"
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* Browser window frame */}
      <div className="surface-card rounded-2xl overflow-hidden border border-[var(--border)]">
        {/* Browser top chrome */}
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--site)] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
          </div>
          <div className="rounded-md border border-[var(--border)] bg-[var(--card)] px-3 py-0.5 text-[11px] text-[var(--muted-foreground)] font-mono">
            mailcheap.ai/{tab === "write" ? "campaigns/6f3a9c" : tab}
          </div>
          <div className="w-10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[430px] bg-[var(--card)]">
          {/* App Sidebar */}
          <aside className="hidden md:flex md:col-span-2 flex-col justify-between border-r border-[var(--border)] bg-[var(--sidebar)] p-3 text-[12px]">
            <div className="space-y-0.5">
              <div className="px-2 py-1.5 font-semibold text-[13px] mb-2">MailCheap</div>
              {[
                { label: "Overview", active: tab === "stats" },
                { label: "Campaigns", active: tab === "write" || tab === "schedule" },
                { label: "Automations", active: tab === "automations" },
                { label: "Contacts", active: false },
                { label: "Newsletters", active: tab === "website" },
                { label: "Domains", active: false },
                { label: "API keys", active: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`rounded-md px-2.5 py-1.5 font-medium ${
                    item.active
                      ? "bg-[var(--secondary)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)]"
                  }`}
                >
                  {item.label}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-[var(--border)] pt-2.5 px-1">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--primary)] text-[11px] font-semibold text-[var(--primary-foreground)]">
                M
              </span>
              <span className="font-medium truncate">Marc</span>
            </div>
          </aside>

          {/* Main stage */}
          <div className="md:col-span-10 p-4 sm:p-6">
            {tab === "write" && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3 mb-4">
                  <div className="flex items-center gap-2 text-[13px]">
                    <span className="text-[var(--muted-foreground)]">Campaigns /</span>
                    <span className="font-medium">New campaign</span>
                    <span className="rounded-full bg-[var(--secondary)] px-2 py-0.5 text-[11px] text-[var(--muted-foreground)]">
                      Draft
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-1 text-[12px]">
                      <FlaskConical className="h-3 w-3" /> Test
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-1 text-[12px]">
                      <Eye className="h-3 w-3" /> Preview
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[var(--primary)] px-2.5 py-1 text-[12px] font-medium text-[var(--primary-foreground)]">
                      <Send className="h-3 w-3" /> Send
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  {/* Left: Editor */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-[12px]">
                        <span className="w-16 text-[var(--muted-foreground)]">Subject</span>
                        <input
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="flex-1 rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-[13px] font-medium focus:outline-none focus:ring-1 focus:ring-[var(--ring)]"
                        />
                      </div>
                      <div className="flex items-center gap-2 text-[12px]">
                        <span className="w-16 text-[var(--muted-foreground)]">Preview</span>
                        <input
                          value={preview}
                          onChange={(e) => setPreview(e.target.value)}
                          className="flex-1 rounded-md border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-[12px] text-[var(--muted-foreground)] focus:outline-none focus:ring-1 focus:ring-[var(--ring)]"
                        />
                      </div>
                    </div>

                    <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 space-y-2.5 text-left">
                      <h3 className="text-lg font-semibold tracking-tight">Fastest growing startups of the week</h3>
                      <p className="text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                        Hi friend, every week I pick the 3 startups on TrustMRR that grew the most. Every number is verified revenue.
                      </p>
                      <div className="rounded-lg bg-[var(--secondary)] p-3 text-[12.5px] space-y-1">
                        <p className="font-semibold text-[var(--foreground)]">This week&apos;s 3</p>
                        <p className="text-[var(--muted-foreground)]">
                          <strong>Camzy</strong>, an app for Tesla owners, makes $3K a month.{" "}
                          <strong>ChateasyAI</strong> made $5,310 in 30 days, after 4 months at $0.{" "}
                          <strong>WeddX</strong>, a Premiere Pro plugin, grew 1,906% to $12K.
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 pt-1 text-[11px] text-[var(--muted-foreground)]">
                        <kbd className="rounded border border-[var(--border)] bg-[var(--secondary)] px-1.5 py-0.5 font-mono">/</kbd>
                        <span>Type / for Heading 1, Image, Callout Box, or Button</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Gmail Preview */}
                  <div className="lg:col-span-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-medium text-[var(--muted-foreground)]">Live Gmail preview</span>
                      <div className="inline-flex rounded-md border border-[var(--border)] p-0.5 bg-[var(--site)]">
                        <button
                          type="button"
                          onClick={() => setDevice("desktop")}
                          className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] cursor-pointer ${
                            device === "desktop" ? "bg-[var(--card)] font-medium shadow-2xs" : "text-[var(--muted-foreground)]"
                          }`}
                        >
                          <Monitor className="h-3 w-3" /> Desktop
                        </button>
                        <button
                          type="button"
                          onClick={() => setDevice("mobile")}
                          className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] cursor-pointer ${
                            device === "mobile" ? "bg-[var(--card)] font-medium shadow-2xs" : "text-[var(--muted-foreground)]"
                          }`}
                        >
                          <Smartphone className="h-3 w-3" /> Mobile
                        </button>
                      </div>
                    </div>

                    <div
                      className={`mx-auto rounded-xl border border-[var(--border)] bg-[var(--background)] overflow-hidden transition-all ${
                        device === "mobile" ? "max-w-[260px]" : "w-full"
                      }`}
                    >
                      <div className="border-b border-[var(--border)] bg-[var(--site)] px-3 py-2 flex items-center justify-between text-[11px]">
                        <span className="font-semibold">Primary</span>
                        <span className="text-[var(--muted-foreground)]">9:41 AM</span>
                      </div>
                      <div className="divide-y divide-[var(--border)] text-left text-[11.5px]">
                        <div className="bg-blue-500/5 px-3 py-2.5">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-[var(--foreground)]">Unicorne</span>
                            <span className="text-[10px] font-medium text-blue-600 dark:text-blue-400">9:41 AM</span>
                          </div>
                          <p className="font-medium truncate">{subject}</p>
                          <p className="text-[var(--muted-foreground)] truncate text-[11px]">{preview}</p>
                        </div>
                        <div className="px-3 py-2 opacity-60">
                          <div className="flex justify-between">
                            <span className="font-medium">Julia Martins</span>
                            <span className="text-[10px]">9:12 AM</span>
                          </div>
                          <p className="truncate text-[11px] text-[var(--muted-foreground)]">Dinner on Saturday? Does 8 work?</p>
                        </div>
                        <div className="px-3 py-2 opacity-50">
                          <div className="flex justify-between">
                            <span className="font-medium">Tom Becker</span>
                            <span className="text-[10px]">Yesterday</span>
                          </div>
                          <p className="truncate text-[11px] text-[var(--muted-foreground)]">Photos from the trip — link inside</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "schedule" && (
              <div className="max-w-lg mx-auto py-4 space-y-5 text-left">
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-[13px]">
                  <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>
                    <strong>Best time to send:</strong> Your readers open most on <strong>Sunday around 9 AM</strong>.
                  </span>
                </div>
                <div>
                  <p className="text-[12px] font-medium text-[var(--muted-foreground)] mb-2">Day</p>
                  <div className="grid grid-cols-7 gap-1.5">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSelectedDay(d)}
                        className={`rounded-lg border py-2 text-[12px] font-medium cursor-pointer ${
                          selectedDay === d
                            ? "border-[var(--foreground)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                            : "border-[var(--border)] bg-[var(--background)] hover:bg-[var(--secondary)]"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[12px] font-medium text-[var(--muted-foreground)] mb-2">Time</p>
                  <div className="grid grid-cols-3 gap-2">
                    {["8:00 AM", "9:00 AM", "12:00 PM"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSelectedTime(t)}
                        className={`rounded-lg border py-2 text-[13px] font-medium cursor-pointer ${
                          selectedTime === t
                            ? "border-[var(--foreground)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                            : "border-[var(--border)] bg-[var(--background)] hover:bg-[var(--secondary)]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--site)] px-4 py-3 text-[13px]">
                  <span>
                    Schedule for <strong>{selectedDay}, {selectedTime}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[var(--primary)] px-3 py-1 text-[12px] font-medium text-[var(--primary-foreground)]">
                    <Check className="h-3.5 w-3.5" /> Confirmed
                  </span>
                </div>
              </div>
            )}

            {tab === "stats" && (
              <div className="space-y-5 text-left">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Sent", value: "61.2K", delta: "+9%" },
                    { label: "Opened", value: "48.6%", delta: "+1.8%" },
                    { label: "Clicked", value: "6.9%", delta: "+0.6%" },
                    { label: "Unsubscribed", value: "0.21%", delta: "−0.04%" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-[var(--border)] bg-[var(--site)] p-4">
                      <p className="text-[12px] text-[var(--muted-foreground)]">{s.label}</p>
                      <p className="mt-1 text-2xl font-semibold tabular-nums">{s.value}</p>
                      <p className="mt-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">{s.delta}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--site)] p-5">
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <p className="text-[12px] text-[var(--muted-foreground)]">Active subscribers</p>
                      <p className="text-2xl font-semibold tabular-nums">15,541</p>
                    </div>
                    <span className="text-[12px] font-medium text-emerald-600 dark:text-emerald-400">
                      +1,304 in 30 days
                    </span>
                  </div>
                  <div className="flex items-end gap-2 h-28">
                    {[38, 44, 42, 51, 56, 60, 64, 68, 72, 78, 86, 95].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-md bg-[var(--primary)]/85" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "website" && (
              <div className="max-w-xl mx-auto rounded-xl border border-[var(--border)] bg-[var(--site)] p-6 text-left">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-5">
                  <span className="font-semibold text-[15px]">Unicorne</span>
                  <span className="rounded-md border border-[var(--border)] bg-[var(--card)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--muted-foreground)]">
                    unicorne.mailcheap.ai
                  </span>
                </div>
                <div className="text-center py-4">
                  <h4 className="font-editorial text-2xl font-semibold">Unicorne</h4>
                  <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
                    The fastest growing startups on TrustMRR, every week.
                  </p>
                  <div className="mt-4 flex max-w-sm mx-auto gap-2">
                    <div className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-left text-[12px] text-[var(--muted-foreground)]">
                      you@example.com
                    </div>
                    <span className="rounded-lg bg-[var(--primary)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--primary-foreground)]">
                      Subscribe
                    </span>
                  </div>
                </div>
                <div className="mt-4 divide-y divide-[var(--border)] text-[13px]">
                  {[
                    { date: "Aug 25", title: "This app for Tesla owners makes $3K/month" },
                    { date: "Aug 18", title: "This AI chat tool just hit 3,364% growth!" },
                    { date: "Aug 3", title: "Is SaaS dead?" },
                  ].map((post) => (
                    <div key={post.title} className="flex items-center justify-between py-2.5">
                      <span className="font-medium">{post.title}</span>
                      <span className="text-[11px] text-[var(--muted-foreground)]">{post.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "automations" && (
              <div className="max-w-md mx-auto py-2 flex flex-col items-center gap-2.5 text-left">
                <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--site)] px-4 py-3 flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-[var(--muted-foreground)]" />
                  <div className="text-[12.5px]">
                    <span className="text-[var(--muted-foreground)]">When someone </span>
                    <strong>Joins the newsletter</strong>
                  </div>
                </div>
                <div className="h-4 w-px bg-[var(--border)]" />
                <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[var(--muted-foreground)]" />
                  <div className="text-[12.5px]">
                    <p className="text-[11px] text-[var(--muted-foreground)]">Email 1 · right away</p>
                    <p className="font-medium">Welcome to Unicorne</p>
                  </div>
                </div>
                <div className="h-4 w-px bg-[var(--border)]" />
                <div className="rounded-full border border-[var(--border)] bg-[var(--site)] px-3.5 py-1 text-[11.5px] inline-flex items-center gap-1.5 text-[var(--muted-foreground)]">
                  <Clock className="h-3.5 w-3.5" /> Wait 2 days
                </div>
                <div className="h-4 w-px bg-[var(--border)]" />
                <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--site)] px-4 py-3 flex items-center gap-3">
                  <Split className="h-4 w-4 text-[var(--muted-foreground)]" />
                  <div className="text-[12.5px]">
                    <span className="text-[var(--muted-foreground)]">If they </span>
                    <strong>Opened the email before</strong>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 w-full pt-1">
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 text-[12px]">
                    <span className="text-[10px] font-semibold uppercase text-emerald-600 dark:text-emerald-400">Yes</span>
                    <p className="mt-1 font-medium">Your first three reads</p>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-[12px]">
                    <span className="text-[10px] font-semibold uppercase text-[var(--muted-foreground)]">No</span>
                    <p className="mt-1 font-medium">In case you missed it</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
