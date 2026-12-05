"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  Send,
  FlaskConical,
  CalendarClock,
  Monitor,
  Smartphone,
  Plus,
  Trash2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import type { EditorBlock } from "@/lib/email";

const BLOCK_TYPES: Array<{ type: EditorBlock["type"]; label: string; hint: string }> = [
  { type: "h1", label: "Heading 1", hint: "Large section title" },
  { type: "h2", label: "Heading 2", hint: "Subheading" },
  { type: "paragraph", label: "Paragraph", hint: "Body text" },
  { type: "box", label: "Callout Box", hint: "Highlighted summary card" },
  { type: "quote", label: "Quote", hint: "Editorial pull quote" },
  { type: "button", label: "Button", hint: "Call-to-action link" },
  { type: "divider", label: "Divider", hint: "Horizontal rule" },
];

export default function CampaignEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [subject, setSubject] = useState("");
  const [previewText, setPreviewText] = useState("");
  const [status, setStatus] = useState("draft");
  const [blocks, setBlocks] = useState<EditorBlock[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [showSlashMenu, setShowSlashMenu] = useState(false);
  const [toast, setToast] = useState("");
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduleDate, setScheduleDate] = useState("");

  useEffect(() => {
    fetch(`/api/campaigns/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.campaign) {
          setSubject(data.campaign.subject);
          setPreviewText(data.campaign.previewText || "");
          setStatus(data.campaign.status);
          setBlocks(JSON.parse(data.campaign.blocksJson || "[]"));
        }
        setLoading(false);
      });
  }, [id]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  };

  const save = async (silent = false) => {
    setSaving(true);
    await fetch(`/api/campaigns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, previewText, blocks }),
    });
    setSaving(false);
    if (!silent) notify("Draft saved.");
  };

  const addBlock = (type: EditorBlock["type"]) => {
    const defaults: Record<EditorBlock["type"], string> = {
      h1: "New heading",
      h2: "Subheading",
      paragraph: "Write your paragraph here...",
      box: "Key takeaway or highlight box...",
      quote: "A memorable quote...",
      button: "Read full story",
      image: "",
      divider: "",
    };
    setBlocks((prev) => [
      ...prev,
      {
        id: `b-${Date.now()}`,
        type,
        content: defaults[type],
        url: type === "button" ? "https://mailcheap.ai" : undefined,
      },
    ]);
    setShowSlashMenu(false);
  };

  const updateBlock = (blockId: string, patch: Partial<EditorBlock>) => {
    setBlocks((prev) => prev.map((b) => (b.id === blockId ? { ...b, ...patch } : b)));
  };

  const removeBlock = (blockId: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== blockId));
  };

  const sendAction = async (mode: "test" | "schedule" | "send") => {
    await save(true);
    const res = await fetch(`/api/campaigns/${id}/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode,
        scheduledFor: mode === "schedule" ? scheduleDate || new Date(Date.now() + 86400_000).toISOString() : undefined,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      if (data.campaign?.status) setStatus(data.campaign.status);
      setShowSchedule(false);
      notify(data.message || "Done!");
    } else {
      notify(data.error || "Action failed");
    }
  };

  if (loading) {
    return <div className="p-8 text-[14px] text-[var(--muted-foreground)]">Loading editor...</div>;
  }

  return (
    <div className="space-y-5">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/campaigns"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--secondary)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[15px]">{subject || "Untitled issue"}</span>
              <span className="rounded-full bg-[var(--secondary)] px-2 py-0.5 text-[11px] capitalize text-[var(--muted-foreground)]">
                {status}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => save(false)}
            disabled={saving}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-[12.5px] font-medium hover:bg-[var(--secondary)] cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving..." : "Save"}
          </button>
          <button
            onClick={() => sendAction("test")}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-[12.5px] font-medium hover:bg-[var(--secondary)] cursor-pointer"
          >
            <FlaskConical className="h-3.5 w-3.5" />
            Send test
          </button>
          <button
            onClick={() => setShowSchedule((s) => !s)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-[12.5px] font-medium hover:bg-[var(--secondary)] cursor-pointer"
          >
            <CalendarClock className="h-3.5 w-3.5" />
            Schedule
          </button>
          <button
            onClick={() => sendAction("send")}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 text-[12.5px] font-medium text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            Send now
          </button>
        </div>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-[13px] text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {showSchedule && (
        <div className="surface-card rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[13px]">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <span>Best time to send: <strong>Sunday at 9:00 AM</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="datetime-local"
              value={scheduleDate}
              onChange={(e) => setScheduleDate(e.target.value)}
              className="h-8 rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 text-[12.5px]"
            />
            <button
              onClick={() => sendAction("schedule")}
              className="h-8 rounded-lg bg-[var(--primary)] px-3 text-[12.5px] font-medium text-[var(--primary-foreground)] cursor-pointer"
            >
              Confirm schedule
            </button>
          </div>
        </div>
      )}

      {/* Split Editor + Live Gmail Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Block Editor */}
        <div className="lg:col-span-7 surface-card rounded-2xl p-5 space-y-4">
          <div className="space-y-2.5 border-b border-[var(--border)] pb-4">
            <div className="flex items-center gap-3">
              <label className="w-20 text-[12.5px] text-[var(--muted-foreground)]">Subject</label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Write a compelling subject line..."
                className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-[14px] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
            </div>
            <div className="flex items-center gap-3">
              <label className="w-20 text-[12.5px] text-[var(--muted-foreground)]">Preview</label>
              <input
                value={previewText}
                onChange={(e) => setPreviewText(e.target.value)}
                placeholder="Inbox preview snippet..."
                className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-[13px] text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
            </div>
          </div>

          {/* Blocks */}
          <div className="space-y-3">
            {blocks.map((block) => (
              <div
                key={block.id}
                className="group relative rounded-xl border border-transparent hover:border-[var(--border)] p-2 -mx-2 transition-colors"
              >
                <div className="flex items-start gap-2">
                  <div className="flex-1">
                    {block.type === "divider" ? (
                      <hr className="my-3 border-[var(--border)]" />
                    ) : block.type === "button" ? (
                      <div className="flex flex-wrap gap-2">
                        <input
                          value={block.content}
                          onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                          placeholder="Button label"
                          className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-[13px] font-medium"
                        />
                        <input
                          value={block.url || ""}
                          onChange={(e) => updateBlock(block.id, { url: e.target.value })}
                          placeholder="https://..."
                          className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-[13px] text-[var(--muted-foreground)]"
                        />
                      </div>
                    ) : (
                      <textarea
                        rows={block.type === "h1" || block.type === "h2" ? 1 : 3}
                        value={block.content}
                        onChange={(e) => {
                          if (e.target.value === "/") {
                            setShowSlashMenu(true);
                          }
                          updateBlock(block.id, { content: e.target.value });
                        }}
                        className={`w-full resize-none bg-transparent focus:outline-none ${
                          block.type === "h1"
                            ? "text-2xl font-semibold tracking-tight"
                            : block.type === "h2"
                              ? "text-lg font-semibold"
                              : block.type === "box"
                                ? "rounded-xl bg-[var(--secondary)] p-3.5 text-[14px]"
                                : block.type === "quote"
                                  ? "border-l-2 border-[var(--foreground)] pl-3 italic text-[15px] text-[var(--muted-foreground)]"
                                  : "text-[14.5px] leading-relaxed"
                        }`}
                      />
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeBlock(block.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded text-[var(--muted-foreground)] hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Slash Command Bar */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowSlashMenu((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--border)] px-3 py-1.5 text-[12.5px] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add block (or press /)
            </button>

            {showSlashMenu && (
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--site)] p-2">
                {BLOCK_TYPES.map((bt) => (
                  <button
                    key={bt.type}
                    type="button"
                    onClick={() => addBlock(bt.type)}
                    className="rounded-lg px-2.5 py-2 text-left hover:bg-[var(--card)] transition-colors cursor-pointer"
                  >
                    <p className="text-[12.5px] font-medium">{bt.label}</p>
                    <p className="text-[11px] text-[var(--muted-foreground)]">{bt.hint}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Desktop / Mobile Gmail Preview */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-[var(--muted-foreground)]">Live email preview</span>
            <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--card)] p-0.5">
              <button
                type="button"
                onClick={() => setDevice("desktop")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[12px] cursor-pointer ${
                  device === "desktop" ? "bg-[var(--secondary)] font-medium" : "text-[var(--muted-foreground)]"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setDevice("mobile")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[12px] cursor-pointer ${
                  device === "mobile" ? "bg-[var(--secondary)] font-medium" : "text-[var(--muted-foreground)]"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" /> Mobile
              </button>
            </div>
          </div>

          <div
            className={`mx-auto surface-card rounded-2xl overflow-hidden border border-[var(--border)] transition-all ${
              device === "mobile" ? "max-w-[320px]" : "w-full"
            }`}
          >
            {/* Inbox Row Preview */}
            <div className="border-b border-[var(--border)] bg-[var(--site)] px-4 py-3 text-[12px]">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Your Newsletter</span>
                <span className="text-[11px] text-[var(--muted-foreground)]">9:41 AM</span>
              </div>
              <p className="font-medium truncate mt-0.5">{subject || "Untitled issue"}</p>
              <p className="text-[var(--muted-foreground)] truncate text-[11.5px]">
                {previewText || "Preview text appears here..."}
              </p>
            </div>

            {/* Email Body Preview */}
            <div className="p-5 space-y-3.5 bg-[var(--card)] text-[14px]">
              {blocks.map((b) => {
                if (b.type === "h1") return <h1 key={b.id} className="text-xl font-semibold tracking-tight">{b.content}</h1>;
                if (b.type === "h2") return <h2 key={b.id} className="text-base font-semibold pt-1">{b.content}</h2>;
                if (b.type === "box")
                  return (
                    <div key={b.id} className="rounded-lg bg-[var(--secondary)] p-3 text-[13px]">
                      {b.content}
                    </div>
                  );
                if (b.type === "quote")
                  return (
                    <blockquote key={b.id} className="border-l-2 border-[var(--foreground)] pl-3 italic text-[var(--muted-foreground)]">
                      {b.content}
                    </blockquote>
                  );
                if (b.type === "button")
                  return (
                    <div key={b.id}>
                      <span className="inline-block rounded-lg bg-[var(--primary)] px-4 py-2 text-[12.5px] font-medium text-[var(--primary-foreground)]">
                        {b.content}
                      </span>
                    </div>
                  );
                if (b.type === "divider") return <hr key={b.id} className="border-[var(--border)]" />;
                return (
                  <p key={b.id} className="leading-relaxed text-[var(--foreground)]/90">
                    {b.content}
                  </p>
                );
              })}

              <div className="border-t border-[var(--border)] pt-4 mt-6 text-[11px] text-[var(--muted-foreground)]">
                No &ldquo;Powered by&rdquo; badge · <span className="underline">One-click unsubscribe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
