"use client";

import React, { useEffect, useState } from "react";
import { Plus, Upload, Search, Trash2, CheckCircle2, AlertCircle } from "lucide-react";

interface Contact {
  id: string;
  email: string;
  firstName: string | null;
  company: string | null;
  status: string;
  tagsJson: string;
  emailsReceived: number;
  opensCount: number;
  clicksCount: number;
  subscribedAt: string;
}

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const [showAdd, setShowAdd] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [newCompany, setNewCompany] = useState("");
  const [newTags, setNewTags] = useState("");

  const [showImport, setShowImport] = useState(false);
  const [importSource, setImportSource] = useState("beehiiv");
  const [csvText, setCsvText] = useState(
    "email,first_name,company\nana@gmail.com,Ana,Studio\nben@icloud.com,Ben,Forge\ntypo@gmial.com,Typo,Test\nspam@mailinator.com,Temp,Throwaway"
  );
  const [importResult, setImportResult] = useState<{ imported: number; skipped: number; reasons: Array<{ email: string; reason: string }> } | null>(null);

  const load = async (q = query, st = statusFilter) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (st !== "all") params.set("status", st);
    const res = await fetch(`/api/contacts?${params.toString()}`);
    const data = await res.json();
    setContacts(data.contacts || []);
    setCounts(data.counts || {});
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const addContact = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: newEmail, firstName: newName, company: newCompany, tags: newTags }),
    });
    if (res.ok) {
      setNewEmail("");
      setNewName("");
      setNewCompany("");
      setNewTags("");
      setShowAdd(false);
      load();
    }
  };

  const runImport = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/contacts/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ csv: csvText, source: importSource }),
    });
    const data = await res.json();
    if (res.ok) {
      setImportResult({ imported: data.imported, skipped: data.skipped, reasons: data.reasons || [] });
      load();
    }
  };

  const remove = async (id: string) => {
    await fetch(`/api/contacts/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Contacts</h1>
          <p className="text-[14px] text-[var(--muted-foreground)] mt-0.5">
            Store unlimited contacts for free. You only pay when you send emails.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setShowImport((s) => !s);
              setShowAdd(false);
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3.5 text-[13px] font-medium hover:bg-[var(--secondary)] cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            Import CSV
          </button>
          <button
            onClick={() => {
              setShowAdd((s) => !s);
              setShowImport(false);
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 text-[13px] font-medium text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Add contact
          </button>
        </div>
      </div>

      {/* Add Contact Panel */}
      {showAdd && (
        <form onSubmit={addContact} className="surface-card rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
          <div>
            <label className="block text-[12px] font-medium mb-1">Email *</label>
            <input
              type="email"
              required
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="reader@hey.com"
              className="w-full h-9 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[13px]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium mb-1">First name</label>
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Sofia"
              className="w-full h-9 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[13px]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium mb-1">Company</label>
            <input
              value={newCompany}
              onChange={(e) => setNewCompany(e.target.value)}
              placeholder="Acme Studio"
              className="w-full h-9 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[13px]"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium mb-1">Tags (comma-sep)</label>
            <input
              value={newTags}
              onChange={(e) => setNewTags(e.target.value)}
              placeholder="design, vip"
              className="w-full h-9 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[13px]"
            />
          </div>
          <button
            type="submit"
            className="h-9 rounded-lg bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-foreground)] cursor-pointer"
          >
            Save contact
          </button>
        </form>
      )}

      {/* CSV Import Panel with Deliverability Filter */}
      {showImport && (
        <form onSubmit={runImport} className="surface-card rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-[15px] font-semibold">Import from beehiiv, Substack, or MailCheap</h2>
              <p className="text-[12.5px] text-[var(--muted-foreground)]">
                Automatic spam protection filters out typos (e.g. gmial.com), disposable inboxes, and role addresses.
              </p>
            </div>
            <div className="flex gap-1.5">
              {["beehiiv", "substack", "mailcheap"].map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImportSource(src)}
                  className={`rounded-lg px-3 py-1 text-[12px] font-medium capitalize cursor-pointer ${
                    importSource === src
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "bg-[var(--secondary)] text-[var(--muted-foreground)]"
                  }`}
                >
                  {src}
                </button>
              ))}
            </div>
          </div>

          <textarea
            rows={5}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 font-mono text-[12.5px]"
          />

          <div className="flex items-center justify-between">
            <span className="text-[12px] text-[var(--muted-foreground)]">Format: email,first_name,company</span>
            <button
              type="submit"
              className="h-9 rounded-lg bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-foreground)] cursor-pointer"
            >
              Run hygiene filter & import
            </button>
          </div>

          {importResult && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--site)] p-4 space-y-2 text-[13px]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" /> {importResult.imported} imported
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-amber-600 dark:text-amber-400">
                  <AlertCircle className="h-4 w-4" /> {importResult.skipped} filtered out
                </span>
              </div>
              {importResult.reasons.length > 0 && (
                <ul className="text-[12px] text-[var(--muted-foreground)] space-y-0.5">
                  {importResult.reasons.map((r, i) => (
                    <li key={i}>
                      <code>{r.email}</code> — {r.reason}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </form>
      )}

      {/* Search & Status Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "all", label: `All (${counts.all ?? 0})` },
            { id: "active", label: `Active (${counts.active ?? 0})` },
            { id: "cleaned", label: `Cleaned (${counts.cleaned ?? 0})` },
            { id: "unsubscribed", label: `Unsubscribed (${counts.unsubscribed ?? 0})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setStatusFilter(t.id)}
              className={`rounded-lg px-3 py-1.5 text-[12.5px] font-medium cursor-pointer ${
                statusFilter === t.id
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "bg-[var(--card)] border border-[var(--border)] text-[var(--muted-foreground)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            load(query, statusFilter);
          }}
          className="relative w-full sm:w-64"
        >
          <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search email, name, tag..."
            className="w-full h-9 rounded-lg border border-[var(--border)] bg-[var(--card)] pl-8 pr-3 text-[13px]"
          />
        </form>
      </div>

      {/* Contacts Table */}
      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13.5px]">
            <thead className="border-b border-[var(--border)] bg-[var(--site)] text-[12px] text-[var(--muted-foreground)]">
              <tr>
                <th className="px-4 py-3 font-medium">Contact</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Tags</th>
                <th className="px-4 py-3 font-medium text-right">Open rate</th>
                <th className="px-4 py-3 font-medium text-right">Added</th>
                <th className="px-4 py-3 w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[var(--muted-foreground)]">
                    Loading contacts...
                  </td>
                </tr>
              ) : contacts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[var(--muted-foreground)]">
                    No contacts match this filter.
                  </td>
                </tr>
              ) : (
                contacts.map((c) => {
                  const tags: string[] = JSON.parse(c.tagsJson || "[]");
                  const openRate = c.emailsReceived ? `${Math.round((c.opensCount / c.emailsReceived) * 100)}%` : "—";
                  return (
                    <tr key={c.id} className="hover:bg-[var(--site)]/50">
                      <td className="px-4 py-3">
                        <p className="font-medium">{c.email}</p>
                        {(c.firstName || c.company) && (
                          <p className="text-[12px] text-[var(--muted-foreground)]">
                            {[c.firstName, c.company].filter(Boolean).join(" · ")}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${
                            c.status === "active"
                              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                              : c.status === "cleaned"
                                ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                                : "bg-[var(--secondary)] text-[var(--muted-foreground)]"
                          }`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {tags.map((t) => (
                            <span key={t} className="rounded bg-[var(--secondary)] px-1.5 py-0.5 text-[11px]">
                              {t}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">{openRate}</td>
                      <td className="px-4 py-3 text-right text-[12px] text-[var(--muted-foreground)]">
                        {new Date(c.subscribedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => remove(c.id)}
                          className="p-1 rounded text-[var(--muted-foreground)] hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
