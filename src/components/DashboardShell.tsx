"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Mail,
  GitBranch,
  Users,
  Globe,
  ShieldCheck,
  KeyRound,
  CreditCard,
  LogOut,
  ExternalLink,
  Moon,
  Sun,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/campaigns", label: "Campaigns", icon: Mail },
  { href: "/dashboard/automations", label: "Automations", icon: GitBranch },
  { href: "/dashboard/contacts", label: "Contacts", icon: Users },
  { href: "/dashboard/newsletters", label: "Newsletters", icon: Globe },
  { href: "/dashboard/domains", label: "Domains", icon: ShieldCheck },
  { href: "/dashboard/api-keys", label: "API keys", icon: KeyRound },
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
];

export function DashboardShell({
  user,
  newsletter,
  children,
}: {
  user: { id: string; name: string; email: string; plan: string };
  newsletter: { id: string; name: string; slug: string } | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("mc-theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("mc-theme", next ? "dark" : "light");
  };

  const signOut = async () => {
    await fetch("/api/auth/signout", { method: "POST" });
    router.push("/sign-in");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex bg-[var(--site)]">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 hidden md:flex flex-col justify-between border-r border-[var(--sidebar-border)] bg-[var(--sidebar)] px-3 py-4">
        <div>
          <div className="flex items-center justify-between px-2.5 mb-5">
            <Link href="/dashboard">
              <BrandLogo size={22} />
            </Link>
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="h-7 w-7 inline-flex items-center justify-center rounded-md text-[var(--muted-foreground)] hover:bg-[var(--secondary)] cursor-pointer"
            >
              {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>

          {newsletter && (
            <Link
              href={`/n/${newsletter.slug}`}
              target="_blank"
              className="mb-4 flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[12.5px] hover:bg-[var(--secondary)] transition-colors"
            >
              <div className="min-w-0">
                <p className="font-semibold truncate">{newsletter.name}</p>
                <p className="text-[11px] text-[var(--muted-foreground)] truncate">/n/{newsletter.slug}</p>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--muted-foreground)] shrink-0 ml-2" />
            </Link>
          )}

          <nav className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/dashboard"
                  ? pathname === "/dashboard"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px] font-medium transition-colors ${
                    active
                      ? "bg-[var(--secondary)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)]/60 hover:text-[var(--foreground)]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[var(--border)] pt-3 px-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="h-7 w-7 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center text-[12px] font-semibold shrink-0">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-medium truncate">{user.name}</p>
                <p className="text-[11px] text-[var(--muted-foreground)] capitalize">{user.plan} plan</p>
              </div>
            </div>
            <button
              onClick={signOut}
              title="Sign out"
              className="h-7 w-7 inline-flex items-center justify-center rounded-md text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Nav */}
        <div className="md:hidden flex items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-4 h-14">
          <Link href="/dashboard">
            <BrandLogo size={20} />
          </Link>
          <div className="flex items-center gap-2 text-[12px]">
            <Link href="/dashboard/campaigns" className="px-2 py-1 rounded bg-[var(--secondary)]">Campaigns</Link>
            <Link href="/dashboard/contacts" className="px-2 py-1 rounded bg-[var(--secondary)]">Contacts</Link>
            <button onClick={signOut} className="p-1 text-[var(--muted-foreground)]">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
        <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
