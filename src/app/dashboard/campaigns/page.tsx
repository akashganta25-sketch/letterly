"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Calendar, Mail } from "lucide-react";

interface Campaign {
  id: string;
  subject: string;
  previewText: string;
  status: string;
  scheduledFor: string | null;
  sentAt: string | null;
  totalSent: number;
  totalDelivered: number;
  totalOpened: number;
  totalClicked: number;
  updatedAt: string;
}

export default function CampaignsPage() {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const load = async () => {
    const res = await fetch("/api/campaigns");
    const data = await res.json();
    setCampaigns(data.campaigns || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const createNew = async () => {
    setCreating(true);
    const res = await fetch("/api/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject: "Untitled issue" }),
    });
    const data = await res.json();
    if (res.ok && data.campaign?.id) {
      router.push(`/dashboard/campaigns/${data.campaign.id}`);
    } else {
      setCreating(false);
    }
  };

  const remove = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await fetch(`/api/campaigns/${id}`, { method: "DELETE" });
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Campaigns</h1>
          <p className="text-[14px] text-[var(--muted-foreground)] mt-0.5">
            Write, preview, schedule, and send newsletter issues.
          </p>
        </div>
        <button
          onClick={createNew}
          disabled={creating}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-foreground)] hover:opacity-90 disabled:opacity-50 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {creating ? "Creating..." : "New campaign"}
        </button>
      </div>

      <div className="surface-card rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-[14px] text-[var(--muted-foreground)]">Loading campaigns...</div>
        ) : campaigns.length === 0 ? (
          <div className="p-12 text-center">
            <Mail className="h-8 w-8 mx-auto text-[var(--muted-foreground)] mb-3" />
            <p className="font-medium">No campaigns yet</p>
            <p className="text-[13px] text-[var(--muted-foreground)] mt-1">Create your first issue to get started.</p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)]">
            {campaigns.map((c) => {
              const openRate = c.totalDelivered ? `${((c.totalOpened / c.totalDelivered) * 100).toFixed(1)}%` : "—";
              const clickRate = c.totalDelivered ? `${((c.totalClicked / c.totalDelivered) * 100).toFixed(1)}%` : "—";
              return (
                <Link
                  key={c.id}
                  href={`/dashboard/campaigns/${c.id}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-[var(--site)]/70 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="font-medium text-[15px] truncate">{c.subject}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium capitalize shrink-0 ${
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
                    <p className="text-[13px] text-[var(--muted-foreground)] truncate mt-0.5">
                      {c.previewText || "No preview text yet"}
                    </p>
                    {c.scheduledFor && c.status === "scheduled" && (
                      <p className="inline-flex items-center gap-1 text-[11.5px] text-blue-600 dark:text-blue-400 mt-1">
                        <Calendar className="h-3 w-3" /> Scheduled for {new Date(c.scheduledFor).toLocaleString()}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-6 shrink-0 text-[13px]">
                    <div className="text-right">
                      <p className="font-medium tabular-nums">{c.totalSent.toLocaleString()}</p>
                      <p className="text-[11px] text-[var(--muted-foreground)]">Sent</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium tabular-nums">{openRate}</p>
                      <p className="text-[11px] text-[var(--muted-foreground)]">Opened</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium tabular-nums">{clickRate}</p>
                      <p className="text-[11px] text-[var(--muted-foreground)]">Clicked</p>
                    </div>
                    <button
                      onClick={(e) => remove(c.id, e)}
                      title="Delete campaign"
                      className="p-1.5 rounded-md text-[var(--muted-foreground)] hover:text-red-600 hover:bg-red-500/10 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
