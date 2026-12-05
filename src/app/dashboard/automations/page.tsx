"use client";

import React, { useEffect, useState } from "react";
import { Plus, Sparkles, Mail, Clock, Split, Pause, Play, Trash2 } from "lucide-react";

interface Step {
  id: string;
  type: "trigger" | "email" | "wait" | "condition";
  label: string;
  subject?: string;
  yesLabel?: string;
  noLabel?: string;
}

interface Automation {
  id: string;
  name: string;
  triggerType: string;
  status: string;
  stepsJson: string;
  enrolledCount: number;
  completedCount: number;
}

export default function AutomationsPage() {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);

  const load = async () => {
    const res = await fetch("/api/automations");
    const data = await res.json();
    const list: Automation[] = data.automations || [];
    setAutomations(list);
    if (!selectedId && list[0]) setSelectedId(list[0].id);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createAutomation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    const res = await fetch("/api/automations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName.trim() }),
    });
    const data = await res.json();
    setCreating(false);
    setNewName("");
    if (res.ok && data.automation) {
      await load();
      setSelectedId(data.automation.id);
    }
  };

  const toggleStatus = async (auto: Automation) => {
    const next = auto.status === "active" ? "paused" : "active";
    await fetch(`/api/automations/${auto.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    load();
  };

  const remove = async (id: string) => {
    await fetch(`/api/automations/${id}`, { method: "DELETE" });
    setSelectedId(null);
    load();
  };

  const selected = automations.find((a) => a.id === selectedId) ?? automations[0] ?? null;
  const steps: Step[] = selected ? JSON.parse(selected.stepsJson || "[]") : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Automations</h1>
          <p className="text-[14px] text-[var(--muted-foreground)] mt-0.5">
            Welcome new readers, deliver lead magnets, and clean dormant subscribers automatically.
          </p>
        </div>

        <form onSubmit={createAutomation} className="flex items-center gap-2">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. 5-day email course"
            className="h-9 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-[13px]"
          />
          <button
            type="submit"
            disabled={creating}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 text-[13px] font-medium text-[var(--primary-foreground)] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Create
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Automation list */}
        <div className="lg:col-span-5 space-y-3">
          {automations.map((a) => (
            <div
              key={a.id}
              onClick={() => setSelectedId(a.id)}
              className={`surface-card rounded-xl p-4 cursor-pointer border transition-all ${
                selected?.id === a.id ? "border-[var(--foreground)]" : "border-transparent"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[14.5px]">{a.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${
                    a.status === "active"
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                      : "bg-[var(--secondary)] text-[var(--muted-foreground)]"
                  }`}
                >
                  {a.status}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px] text-[var(--muted-foreground)]">
                <span>
                  {a.enrolledCount.toLocaleString()} enrolled · {a.completedCount.toLocaleString()} completed
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleStatus(a);
                    }}
                    className="p-1 rounded hover:bg-[var(--secondary)] cursor-pointer"
                    title={a.status === "active" ? "Pause" : "Activate"}
                  >
                    {a.status === "active" ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(a.id);
                    }}
                    className="p-1 rounded hover:text-red-600 cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Flow Canvas */}
        <div className="lg:col-span-7 surface-card rounded-2xl p-6">
          {selected ? (
            <div className="flex flex-col items-center">
              <p className="text-[12px] font-medium uppercase tracking-wider text-[var(--muted-foreground)] mb-5">
                Flow: {selected.name}
              </p>

              <div className="w-full max-w-md flex flex-col items-center gap-2">
                {steps.map((step, idx) => (
                  <React.Fragment key={step.id}>
                    {idx > 0 && <div className="h-5 w-px bg-[var(--border)]" />}
                    {step.type === "trigger" && (
                      <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--site)] px-4 py-3 flex items-center gap-3 text-[13px]">
                        <Sparkles className="h-4 w-4 text-[var(--muted-foreground)] shrink-0" />
                        <span className="font-medium">{step.label}</span>
                      </div>
                    )}
                    {step.type === "email" && (
                      <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 flex items-center gap-3 text-[13px]">
                        <Mail className="h-4 w-4 text-[var(--muted-foreground)] shrink-0" />
                        <div>
                          <p className="text-[11px] text-[var(--muted-foreground)]">{step.label}</p>
                          <p className="font-medium">{step.subject}</p>
                        </div>
                      </div>
                    )}
                    {step.type === "wait" && (
                      <div className="rounded-full border border-[var(--border)] bg-[var(--site)] px-4 py-1.5 text-[12px] inline-flex items-center gap-1.5 text-[var(--muted-foreground)]">
                        <Clock className="h-3.5 w-3.5" />
                        {step.label}
                      </div>
                    )}
                    {step.type === "condition" && (
                      <div className="w-full space-y-2.5">
                        <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--site)] px-4 py-3 flex items-center gap-3 text-[13px]">
                          <Split className="h-4 w-4 text-[var(--muted-foreground)] shrink-0" />
                          <span className="font-medium">{step.label}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 text-[12.5px]">
                            <span className="text-[10px] font-semibold uppercase text-emerald-600 dark:text-emerald-400">
                              Yes
                            </span>
                            <p className="mt-1 font-medium">{step.yesLabel}</p>
                          </div>
                          <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-[12.5px]">
                            <span className="text-[10px] font-semibold uppercase text-[var(--muted-foreground)]">
                              No
                            </span>
                            <p className="mt-1 font-medium">{step.noLabel}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-center text-[14px] text-[var(--muted-foreground)] py-12">
              Select or create an automation to view its flow.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
