import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)] mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <BrandLogo size={22} />
            <p className="mt-3 text-[13px] text-[var(--muted-foreground)] leading-relaxed">
              Run your newsletter up to 83% cheaper than beehiiv. Pay for emails sent, not dormant subscribers.
            </p>
          </div>
          <div>
            <p className="text-[13px] font-semibold mb-3">Product</p>
            <ul className="space-y-2 text-[13px] text-[var(--muted-foreground)]">
              <li><Link href="/pricing" className="hover:text-[var(--foreground)]">Pricing</Link></li>
              <li><Link href="/compare" className="hover:text-[var(--foreground)]">Compare</Link></li>
              <li><Link href="/api-docs" className="hover:text-[var(--foreground)]">API & MCP Server</Link></li>
              <li><Link href="/tools/list-cleaner" className="hover:text-[var(--foreground)]">Free Email List Cleaner</Link></li>
              <li><Link href="/n/unicorne" className="hover:text-[var(--foreground)]">Live Newsletter Demo</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-semibold mb-3">Compare</p>
            <ul className="space-y-2 text-[13px] text-[var(--muted-foreground)]">
              <li><Link href="/compare/beehiiv" className="hover:text-[var(--foreground)]">Letterly vs beehiiv</Link></li>
              <li><Link href="/compare/mailcheap" className="hover:text-[var(--foreground)]">Letterly vs MailCheap</Link></li>
              <li><Link href="/compare/substack" className="hover:text-[var(--foreground)]">Letterly vs Substack</Link></li>
              <li><Link href="/migrate/beehiiv" className="hover:text-[var(--foreground)]">Migrate from beehiiv</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-semibold mb-3">Account</p>
            <ul className="space-y-2 text-[13px] text-[var(--muted-foreground)]">
              <li><Link href="/sign-in" className="hover:text-[var(--foreground)]">Sign in</Link></li>
              <li><Link href="/sign-up" className="hover:text-[var(--foreground)]">Get started</Link></li>
              <li><Link href="/dashboard" className="hover:text-[var(--foreground)]">Dashboard</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-[12px] text-[var(--muted-foreground)]">
          <p>© {new Date().getFullYear()} Letterly. Built for independent creators & AI agents.</p>
          <p>No &ldquo;Powered by&rdquo; badge on any plan.</p>
        </div>
      </div>
    </footer>
  );
}
