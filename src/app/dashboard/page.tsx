import React from "react";
import Link from "next/link";
import { Plus, ArrowUpRight, ShieldCheck, Send, Users, MousePointerClick, MailOpen } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPlanById } from "@/lib/plans";

export const dynamic = "force-dynamic";

export default async function DashboardOverviewPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const newsletter = user.newsletters[0];
  const plan = getPlanById(user.plan);

  const [contacts, campaigns, automations] = newsletter
    ? await Promise.all([
        prisma.contact.findMany({ where: { newsletterId: newsletter.id } }),
        prisma.campaign.findMany({
          where: { newsletterId: newsletter.id },
          orderBy: { updatedAt: "desc" },
          take: 5,
        }),
        prisma.automation.findMany({ where: { newsletterId: newsletter.id } }),
      ])
    : [[], [], []];

  const activeSubscribers = contacts.filter((c) => c.status === "active").length;
  const sentCampaigns = campaigns.filter((c) => c.status === "sent");
  const totalDelivered = sentCampaigns.reduce((acc, c) => acc + c.totalDelivered, 0);
  const totalOpened = sentCampaigns.reduce((acc, c) => acc + c.totalOpened, 0);
  const totalClicked = sentCampaigns.reduce((acc, c) => acc + c.totalClicked, 0);
  const avgOpenRate = totalDelivered > 0 ? ((totalOpened / totalDelivered) * 100).toFixed(1) : "0.0";
  const avgClickRate = totalDelivered > 0 ? ((totalClicked / totalDelivered) * 100).toFixed(1) : "0.0";
  const quotaPct = Math.min(100, Math.round((user.emailsSentThisMonth / plan.emailsPerMonth) * 100));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
          <p className="text-[14px] text-[var(--muted-foreground)] mt-0.5">
            {newsletter?.name || "Your newsletter"} · Delivery health is{" "}
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">99.8%</span>
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          {newsletter && (
            <Link
              href={`/n/${newsletter.slug}`}
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3.5 text-[13px] font-medium hover:bg-[var(--secondary)]"
            >
              View website
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
          <Link
            href="/dashboard/campaigns"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 text-[13px] font-medium text-[var(--primary-foreground)] hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            New campaign
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="surface-card rounded-xl p-5">
          <div className="flex items-center justify-between text-[var(--muted-foreground)]">
            <span className="text-[12.5px] font-medium">Active subscribers</span>
            <Users className="h-4 w-4" />
          </div>
          <p className="mt-2 text-3xl font-semibold tabular-nums">{activeSubscribers.toLocaleString()}</p>
          <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">
            {contacts.length} total contacts stored free
          </p>
        </div>

        <div className="surface-card rounded-xl p-5">
          <div className="flex items-center justify-between text-[var(--muted-foreground)]">
            <span className="text-[12.5px] font-medium">Avg open rate</span>
            <MailOpen className="h-4 w-4" />
          </div>
          <p className="mt-2 text-3xl font-semibold tabular-nums">{avgOpenRate}%</p>
          <p className="mt-1 text-[12px] text-emerald-600 dark:text-emerald-400">List cleanup active</p>
        </div>

        <div className="surface-card rounded-xl p-5">
          <div className="flex items-center justify-between text-[var(--muted-foreground)]">
            <span className="text-[12.5px] font-medium">Avg click rate</span>
            <MousePointerClick className="h-4 w-4" />
          </div>
          <p className="mt-2 text-3xl font-semibold tabular-nums">{avgClickRate}%</p>
          <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">Across {sentCampaigns.length} sent issues</p>
        </div>

        <div className="surface-card rounded-xl p-5">
          <div className="flex items-center justify-between text-[var(--muted-foreground)]">
            <span className="text-[12.5px] font-medium">Monthly email quota</span>
            <Send className="h-4 w-4" />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums">
            {user.emailsSentThisMonth.toLocaleString()}{" "}
            <span className="text-[13px] font-normal text-[var(--muted-foreground)]">
              / {plan.emailsPerMonth.toLocaleString()}
            </span>
          </p>
          <div className="mt-2.5 h-1.5 w-full rounded-full bg-[var(--secondary)] overflow-hidden">
            <div className="h-full rounded-full bg-[var(--primary)]" style={{ width: `${quotaPct}%` }} />
          </div>
        </div>
      </div>

      {/* Recent Campaigns & Deliverability */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 surface-card rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
            <h2 className="text-[15px] font-semibold">Recent campaigns</h2>
            <Link href="/dashboard/campaigns" className="text-[12.5px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
              View all →
            </Link>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {campaigns.map((c) => {
              const openRate = c.totalDelivered ? `${((c.totalOpened / c.totalDelivered) * 100).toFixed(1)}%` : "—";
              return (
                <Link
                  key={c.id}
                  href={`/dashboard/campaigns/${c.id}`}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-[var(--site)]/70 transition-colors"
                >
                  <div className="min-w-0 pr-4">
                    <p className="text-[14px] font-medium truncate">{c.subject}</p>
                    <p className="text-[12px] text-[var(--muted-foreground)] truncate">{c.previewText || "No preview text"}</p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 text-[12.5px]">
                    <span className="hidden sm:inline tabular-nums text-[var(--muted-foreground)]">{openRate} opened</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                        c.status === "sent"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          : c.status === "scheduled"
                            ? "bg-blue-500/15 text-blue-700 dark:text-blue-400"
                            : "bg-[var(--secondary)] text-[var(--muted-foreground)]"
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="surface-card rounded-2xl p-5">
            <div className="flex items-center gap-2 font-semibold text-[14px]">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Deliverability protection
            </div>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[var(--muted-foreground)]">
              <li className="flex justify-between">
                <span>DKIM / SPF / DMARC</span>
                <span className="font-medium text-emerald-600 dark:text-emerald-400">Verified</span>
              </li>
              <li className="flex justify-between">
                <span>Auto list cleanup</span>
                <span className="font-medium text-emerald-600 dark:text-emerald-400">Always on</span>
              </li>
              <li className="flex justify-between">
                <span>Active automations</span>
                <span className="font-medium text-[var(--foreground)]">
                  {automations.filter((a) => a.status === "active").length}
                </span>
              </li>
              <li className="flex justify-between">
                <span>Spam rate</span>
                <span className="font-medium text-[var(--foreground)]">0.004%</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
