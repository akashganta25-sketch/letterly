"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, Copy, Check, KeyRound } from "lucide-react";

interface ApiKeyItem {
  id: string;
  name: string;
  keyPrefix: string;
  lastUsedAt: string | null;
  createdAt: string;
}

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKeyItem[]>([]);
  const [name, setName] = useState("");
  const [newSecret, setNewSecret] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const load = async () => {
    const res = await fetch("/api/api-keys");
    const data = await res.json();
    setKeys(data.apiKeys || []);
  };

  useEffect(() => {
    load();
  }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/api-keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim() || "AI Agent Key" }),
    });
    const data = await res.json();
    if (res.ok) {
      setNewSecret(data.secret);
      setName("");
      load();
    }
  };

  const revoke = async (id: string) => {
    await fetch(`/api/api-keys?id=${id}`, { method: "DELETE" });
    load();
  };

  const copySecret = () => {
    if (!newSecret) return;
    navigator.clipboard.writeText(newSecret);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">API keys & AI Agents</h1>
        <p className="text-[14px] text-[var(--muted-foreground)] mt-0.5">
          Connect Claude Code, Cursor, Codex, or your own backend to <code>/api/v1/*</code> and <code>/api/mcp</code>.
        </p>
      </div>

      <form onSubmit={create} className="surface-card rounded-2xl p-5 flex flex-col sm:flex-row gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Key name (e.g. Claude Code MCP)"
          className="flex-1 h-10 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[14px]"
        />
        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-4 text-[13.5px] font-medium text-[var(--primary-foreground)] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Generate API key
        </button>
      </form>

      {newSecret && (
        <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-5 space-y-2">
          <p className="text-[13px] font-semibold text-emerald-700 dark:text-emerald-400">
            Copy your new API key now — it won&apos;t be shown again:
          </p>
          <div className="flex items-center gap-2">
            <code className="flex-1 rounded-lg bg-[var(--background)] border border-[var(--border)] px-3 py-2 text-[13px] font-mono break-all">
              {newSecret}
            </code>
            <button
              onClick={copySecret}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 text-[12.5px] font-medium text-[var(--primary-foreground)] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      )}

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="divide-y divide-[var(--border)]">
          {keys.length === 0 ? (
            <div className="p-8 text-center text-[14px] text-[var(--muted-foreground)]">No API keys yet.</div>
          ) : (
            keys.map((k) => (
              <div key={k.id} className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-3">
                  <KeyRound className="h-4 w-4 text-[var(--muted-foreground)]" />
                  <div>
                    <p className="text-[14px] font-medium">{k.name}</p>
                    <p className="text-[12px] font-mono text-[var(--muted-foreground)]">{k.keyPrefix}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-[12px] text-[var(--muted-foreground)]">
                  <span>
                    {k.lastUsedAt ? `Used ${new Date(k.lastUsedAt).toLocaleDateString()}` : "Never used"}
                  </span>
                  <button
                    onClick={() => revoke(k.id)}
                    className="p-1.5 rounded text-[var(--muted-foreground)] hover:text-red-600 cursor-pointer"
                    title="Revoke key"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
