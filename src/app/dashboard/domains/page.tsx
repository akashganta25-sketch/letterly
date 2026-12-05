"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck, CheckCircle2, Globe } from "lucide-react";

export default function DomainsPage() {
  const [domain, setDomain] = useState("");
  const [verified, setVerified] = useState(false);
  const [fromEmail, setFromEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/newsletters")
      .then((r) => r.json())
      .then((d) => {
        if (d.newsletter) {
          setDomain(d.newsletter.customDomain || "");
          setVerified(Boolean(d.newsletter.domainVerified));
          setFromEmail(d.newsletter.fromEmail || "");
        }
      });
  }, []);

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const res = await fetch("/api/domains/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ domain }),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) {
      setVerified(true);
      setFromEmail(data.newsletter.fromEmail);
      setMessage(`Verified ${data.newsletter.customDomain}! DKIM, SPF, Return-Path, and DMARC are active.`);
    } else {
      setMessage(data.error || "Verification failed");
    }
  };

  const activeDomain = domain || "yournewsletter.com";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Domains & Deliverability</h1>
        <p className="text-[14px] text-[var(--muted-foreground)] mt-0.5">
          Send from your own domain with full DKIM, SPF, Return-Path, and DMARC authentication.
        </p>
      </div>

      <form onSubmit={verify} className="surface-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-[var(--muted-foreground)]" />
            <span className="font-semibold text-[15px]">Custom sending domain</span>
          </div>
          {verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[12px] font-medium text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" /> Verified · Sending as {fromEmail}
            </span>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="unicor.ne"
            className="flex-1 h-10 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[14px]"
          />
          <button
            type="submit"
            disabled={loading}
            className="h-10 rounded-lg bg-[var(--primary)] px-5 text-[13.5px] font-medium text-[var(--primary-foreground)] hover:opacity-90 cursor-pointer"
          >
            {loading ? "Checking DNS..." : "Verify DNS records"}
          </button>
        </div>

        {message && (
          <p className="text-[13px] text-emerald-600 dark:text-emerald-400">{message}</p>
        )}
      </form>

      <div className="surface-card rounded-2xl overflow-hidden">
        <div className="border-b border-[var(--border)] px-5 py-4 flex items-center gap-2 font-semibold text-[14px]">
          <ShieldCheck className="h-4 w-4 text-emerald-600" /> DNS Records
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-[var(--border)] bg-[var(--site)] text-[12px] text-[var(--muted-foreground)]">
              <tr>
                <th className="px-4 py-2.5">Type</th>
                <th className="px-4 py-2.5">Host / Name</th>
                <th className="px-4 py-2.5">Value</th>
                <th className="px-4 py-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] font-mono text-[12px]">
              {[
                { type: "TXT", name: `mc._domainkey.${activeDomain}`, value: "v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4..." },
                { type: "TXT", name: activeDomain, value: "v=spf1 include:send.mailcheap.ai ~all" },
                { type: "CNAME", name: `bounce.${activeDomain}`, value: "return.mailcheap.ai" },
                { type: "TXT", name: `_dmarc.${activeDomain}`, value: `v=DMARC1; p=quarantine; rua=mailto:dmarc@${activeDomain}` },
              ].map((rec) => (
                <tr key={rec.name}>
                  <td className="px-4 py-3 font-semibold">{rec.type}</td>
                  <td className="px-4 py-3">{rec.name}</td>
                  <td className="px-4 py-3 text-[var(--muted-foreground)] max-w-xs truncate">{rec.value}</td>
                  <td className="px-4 py-3 text-right font-sans">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        verified
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          : "bg-[var(--secondary)] text-[var(--muted-foreground)]"
                      }`}
                    >
                      {verified ? "Verified" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
