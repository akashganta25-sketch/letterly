"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [newsletterName, setNewsletterName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, newsletterName, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign up failed");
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

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-[var(--site)]">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Link href="/">
            <BrandLogo size={28} />
          </Link>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <h1 className="text-xl font-semibold tracking-tight">Create your newsletter</h1>
          <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
            Launch your newsletter website and start sending in under 60 seconds.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-[12px] font-medium mb-1.5">Your name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full h-10 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium mb-1.5">Newsletter name</label>
              <input
                type="text"
                required
                value={newsletterName}
                onChange={(e) => setNewsletterName(e.target.value)}
                placeholder="Sunday Brief"
                className="w-full h-10 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
            </div>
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
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full h-10 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
            </div>

            {error && <p className="text-[13px] text-[var(--destructive)]">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-4 text-[14px] font-medium text-[var(--primary-foreground)] hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Creating workspace..." : "Create workspace"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-[13px] text-[var(--muted-foreground)]">
            Already have an account?{" "}
            <Link href="/sign-in" className="font-medium text-[var(--foreground)] underline underline-offset-4">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
