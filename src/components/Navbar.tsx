"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun, ArrowRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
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

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--site)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-7">
          <Link href="/" className="hover:opacity-85 transition-opacity">
            <BrandLogo size={24} />
          </Link>
          <nav className="hidden md:flex items-center gap-5 text-[14px] text-[var(--muted-foreground)]">
            <Link href="/pricing" className="hover:text-[var(--foreground)] transition-colors">
              Pricing
            </Link>
            <Link href="/compare" className="hover:text-[var(--foreground)] transition-colors">
              Compare
            </Link>
            <Link href="/api-docs" className="hover:text-[var(--foreground)] transition-colors">
              API & MCP
            </Link>
            <Link href="/n/unicorne" className="hover:text-[var(--foreground)] transition-colors">
              Live Demo Site
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            href="/sign-in"
            className="hidden sm:inline-flex h-8 items-center rounded-lg px-3 text-[13px] font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 text-[13px] font-medium text-[var(--primary-foreground)] hover:opacity-90 transition-opacity"
          >
            Get started
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
