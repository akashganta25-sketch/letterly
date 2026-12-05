"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed");
        setLoading(false);
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error");
      setLoading(false);
    }
  };

  const loginDemo = async () => {
    setError("");
    setLoading(true);
    const res = await fetch("/api/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "demo@mailcheap.ai", password: "password123" }),
    });
    if (res.ok) {
      router.push("/dashboard");
      router.refresh();
    } else {
      setError("Demo account unavailable");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-[var(--site)]">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Link href="/">
            <BrandLogo size={28} />
          </Link>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <h1 className="text-xl font-semibold tracking-tight">Sign in to MailCheap</h1>
          <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
            Welcome back. Enter your credentials to open your dashboard.
          </p>

          <button
            type="button"
            onClick={loginDemo}
            disabled={loading}
            className="mt-5 w-full inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 text-[13px] font-medium text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/15 transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            One-click Demo Login (Unicorne workspace)
          </button>

          <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
            <div className="h-px flex-1 bg-[var(--border)]" />
            or email
            <div className="h-px flex-1 bg-[var(--border)]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[12px] font-medium mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-10 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-10 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
            </div>

            {error && <p className="text-[13px] text-[var(--destructive)]">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 text-[14px] font-medium text-[var(--primary-foreground)] hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Signing in..." : "Sign in"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-[13px] text-[var(--muted-foreground)]">
            No account yet?{" "}
            <Link href="/sign-up" className="font-medium text-[var(--foreground)] underline underline-offset-4">
              Get started
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
