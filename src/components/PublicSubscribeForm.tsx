"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function PublicSubscribeForm({
  slug,
  accent,
  accentFg,
  border,
  surface,
}: {
  slug: string;
  accent: string;
  accentFg: string;
  border: string;
  surface: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/public/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Could not subscribe");
        return;
      }
      setStatus("done");
      setMessage(data.message || "Subscribed!");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error");
    }
  };

  if (status === "done") {
    return (
      <div
        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[14px] font-medium"
        style={{ background: surface, border: `1px solid ${border}` }}
      >
        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        <span>{message}</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          style={{ background: surface, borderColor: border }}
          className="flex-1 h-11 rounded-xl border px-4 text-[14px] focus:outline-none focus:ring-2 focus:ring-black/15"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          style={{ background: accent, color: accentFg }}
          className="h-11 rounded-xl px-5 text-[14px] font-medium hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer shrink-0"
        >
          {status === "loading" ? "Joining..." : "Subscribe"}
        </button>
      </div>
      {status === "error" && <p className="mt-2 text-[12.5px] text-red-600">{message}</p>}
    </form>
  );
}
