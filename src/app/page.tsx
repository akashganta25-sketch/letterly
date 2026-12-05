import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Terminal,
  Upload,
  Sparkles,
  Globe,
  Mail,
  GitBranch,
  Users,
  Code2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroProductDemo } from "@/components/HeroProductDemo";
import { PricingCalculator } from "@/components/PricingCalculator";
import { NEWSLETTER_THEMES } from "@/lib/themes";

const FAQS = [
  {
    q: "How do you keep my emails out of spam?",
    a: "Your emails prove they come from you. DKIM, SPF and DMARC are set up automatically on your shared address or guided on your custom domain. New contacts warm up in steps (1,000 first, then 30%, then the rest) while bounces stay low, and automatic list cleanup pauses dormant readers.",
  },
  {
    q: "Why do you charge per email and not per subscriber?",
    a: "Because sending emails is what costs money. Storing a subscriber costs almost nothing. Most newsletter tools charge per subscriber so you keep paying for people who stopped reading months ago. With MailCheap, you only pay for the emails you actually send.",
  },
  {
    q: "How does it work with my AI agent?",
    a: "Connect MailCheap in Claude, ChatGPT, Cursor, or Codex using our built-in MCP server (/api/mcp) or REST API (/api/v1/*). Your agent can draft issues, send tests, schedule campaigns, import contacts, and pull open/click reports.",
  },
  {
    q: "Can I bring my list from beehiiv, Substack or Mailchimp?",
    a: "Yes. Export your subscribers as a CSV and drop it into the Contacts page. MailCheap automatically filters out typos like gmial.com, disposable inboxes, duplicates, and spam traps in seconds.",
  },
  {
    q: "Do I need my own domain?",
    a: "No. You can start immediately from hello@your-newsletter.mailcheap.ai with a hosted website at /n/your-newsletter, and attach your own custom domain anytime.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 sm:pt-20 pb-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-[12px] font-medium">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">83% cheaper</span> than beehiiv
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-[12px] font-medium">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">75% cheaper</span> than Mailchimp
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-[12px] font-medium">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">75% cheaper</span> than Ghost
            </span>
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.08]">
            Run your newsletter up to{" "}
            <span className="font-editorial italic font-normal">83% cheaper</span> than beehiiv, Mailchimp and Ghost
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[16px] sm:text-[17px] text-[var(--muted-foreground)] leading-relaxed">
            You only pay for the emails you send, not for your dormant subscribers. From{" "}
            <strong className="text-[var(--foreground)]">$19 a month</strong>.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/sign-up"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[var(--primary)] px-6 text-[14px] font-medium text-[var(--primary-foreground)] hover:opacity-90 transition-opacity"
            >
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/sign-in"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-5 text-[14px] font-medium hover:bg-[var(--secondary)] transition-colors"
            >
              Try live demo dashboard
            </Link>
          </div>

          {/* Interactive Product Showcase */}
          <HeroProductDemo />

          {/* AI Agents strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[13px] text-[var(--muted-foreground)]">
            <span>Everything you see here, your AI agent can do too:</span>
            {["ChatGPT", "Claude", "Cursor", "Codex", "Grok Bot"].map((agent) => (
              <span
                key={agent}
                className="rounded-md border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[12px] font-medium text-[var(--foreground)]"
              >
                {agent}
              </span>
            ))}
            <Link href="/api-docs" className="underline underline-offset-4 hover:text-[var(--foreground)]">
              See how →
            </Link>
          </div>
        </section>

        {/* Testimonial + Live Deliverability Metrics */}
        <section className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
          <div className="surface-card rounded-2xl p-6 sm:p-8 text-center">
            <blockquote className="font-editorial text-xl sm:text-2xl leading-snug max-w-2xl mx-auto">
              &ldquo;Moved to MailCheap. Cancelled beehiiv / ActiveCampaign same weekend.{" "}
              <span className="underline decoration-emerald-500/60 decoration-2 underline-offset-4">
                $380/mo now $19.
              </span>
              &rdquo;
            </blockquote>
            <p className="mt-3 text-[13px] text-[var(--muted-foreground)]">
              <strong>Bruce van Zyl</strong> · @brucevanzyl
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[var(--border)] pt-6">
              <div>
                <p className="text-[12px] text-[var(--muted-foreground)]">Delivery rate</p>
                <p className="mt-1 text-3xl font-semibold tabular-nums">99.8%</p>
              </div>
              <div>
                <p className="text-[12px] text-[var(--muted-foreground)]">Spam complaints</p>
                <p className="mt-1 text-3xl font-semibold tabular-nums">0.004%</p>
              </div>
              <div>
                <p className="text-[12px] text-[var(--muted-foreground)]">Emails delivered (30d)</p>
                <p className="mt-1 text-3xl font-semibold tabular-nums">738,282</p>
              </div>
            </div>
          </div>
        </section>

        {/* Everything you need Bento Grid */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Everything you need to run a newsletter
            </h2>
            <p className="mt-3 text-[15px] text-[var(--muted-foreground)]">
              Fast, clean, and built without the bloat that makes legacy newsletter tools slow and overpriced.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: <Mail className="h-4 w-4" />,
                title: "Rich slash editor",
                desc: "Type, then press / to insert headings, callout boxes, quotes, images, and buttons. Live desktop and mobile Gmail preview.",
              },
              {
                icon: <Upload className="h-4 w-4" />,
                title: "1-minute CSV import",
                desc: "Bring your list from beehiiv, Substack, or Mailchimp. Typos like gmial.com, disposable inboxes, and spam traps stay out.",
              },
              {
                icon: <ShieldCheck className="h-4 w-4" />,
                title: "Built-in deliverability",
                desc: "DKIM, SPF, DMARC, one-click unsubscribe, stepped warmup for new contacts, and automatic dormant list cleanup on by default.",
              },
              {
                icon: <Globe className="h-4 w-4" />,
                title: "SEO newsletter website",
                desc: "Every issue gets its own fast web page Google can index, hosted on your-slug or your own custom domain.",
              },
              {
                icon: <GitBranch className="h-4 w-4" />,
                title: "Visual automations",
                desc: "Welcome new readers or send a short course with emails, wait delays, and opened/clicked conditional branches.",
              },
              {
                icon: <Users className="h-4 w-4" />,
                title: "Contacts, tags & segments",
                desc: "See every reader's open rate, click rate, tags, custom fields, and segments—plus REST API POST /api/v1/contacts.",
              },
            ].map((card) => (
              <div key={card.title} className="surface-card rounded-2xl p-6">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--secondary)] text-[var(--foreground)] mb-4">
                  {card.icon}
                </div>
                <h3 className="text-[16px] font-semibold">{card.title}</h3>
                <p className="mt-2 text-[14px] text-[var(--muted-foreground)] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8 Themes Showcase */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                8 handcrafted themes for your website & emails
              </h2>
              <p className="mt-1.5 text-[14px] text-[var(--muted-foreground)]">
                Pick a look in one click. Every theme adapts cleanly to both light and dark mode.
              </p>
            </div>
            <Link
              href="/n/unicorne"
              className="text-[13px] font-medium underline underline-offset-4 hover:opacity-80"
            >
              View live Unicorne site →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {NEWSLETTER_THEMES.map((t) => (
              <div key={t.id} className="surface-card rounded-xl overflow-hidden border border-[var(--border)]">
                <div
                  className="h-28 p-3.5 flex flex-col justify-between"
                  style={{ background: t.light.bg, color: t.light.text }}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[12px] font-semibold ${t.headingFont === "serif" ? "font-editorial" : ""}`}>
                      Unicorne
                    </span>
                    <span
                      className="rounded px-1.5 py-0.5 text-[9px] font-medium"
                      style={{ background: t.light.accent, color: t.light.accentFg }}
                    >
                      Subscribe
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 w-3/4 rounded-full opacity-25" style={{ background: t.light.text }} />
                    <div className="h-1.5 w-1/2 rounded-full opacity-15" style={{ background: t.light.text }} />
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--card)] px-3.5 py-2.5 text-[13px] font-medium">
                  <span>{t.name}</span>
                  <span className="flex -space-x-1">
                    {[t.light.bg, t.light.text, t.light.accent].map((color, idx) => (
                      <span
                        key={idx}
                        className="h-3.5 w-3.5 rounded-full ring-2 ring-[var(--card)] border border-black/10"
                        style={{ background: color }}
                      />
                    ))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Agents & MCP section */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
          <div className="surface-card rounded-2xl p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--secondary)] px-3 py-1 text-[12px] font-medium mb-4">
                  <Sparkles className="h-3.5 w-3.5" /> AI agent first
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  Your AI agent can do everything you can
                </h2>
                <p className="mt-3 text-[14px] text-[var(--muted-foreground)] leading-relaxed">
                  Connect MailCheap to Claude, ChatGPT, Cursor, or Codex via our native MCP endpoint{" "}
                  <code className="rounded bg-[var(--secondary)] px-1.5 py-0.5 text-[12px]">/api/mcp</code> or REST API.
                </p>
                <div className="mt-5 space-y-2 text-[13px]">
                  {[
                    { tool: "create_campaign", desc: "ChatGPT writes your next issue draft" },
                    { tool: "schedule_campaign", desc: "Claude schedules it for Sunday 9 AM" },
                    { tool: "get_campaign_report", desc: "Codex summarizes open & click performance" },
                    { tool: "import_contacts", desc: "Cursor syncs new signups from your app" },
                  ].map((item) => (
                    <div key={item.tool} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <code className="rounded bg-[var(--secondary)] px-1.5 py-0.5 text-[12px] font-mono">
                        {item.tool}
                      </code>
                      <span className="text-[var(--muted-foreground)]">{item.desc}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <Link
                    href="/api-docs"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-foreground)]"
                  >
                    <Terminal className="h-3.5 w-3.5" /> MCP & API Docs
                  </Link>
                  <Link
                    href="/dashboard/api-keys"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] px-4 text-[13px] font-medium hover:bg-[var(--secondary)]"
                  >
                    <Code2 className="h-3.5 w-3.5" /> Generate API Key
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <pre className="rounded-xl border border-[var(--border)] bg-neutral-950 text-neutral-100 p-4 text-[12px] leading-relaxed overflow-x-auto font-mono">
{`curl -X POST https://your-domain.com/api/v1/contacts \\
  -H "Authorization: Bearer mc_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "sofia@hey.com",
    "first_name": "Sofia",
    "tags": ["design", "customer"]
  }'

# → 201 Created
# { "id": "cm8x...", "email": "sofia@hey.com", "status": "active" }`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="mx-auto max-w-5xl px-4 sm:px-6 py-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Every feature, on every plan
            </h2>
            <p className="mt-2.5 text-[15px] text-[var(--muted-foreground)]">
              Plans grow with the emails you send, not the size of your list.
            </p>
          </div>
          <PricingCalculator />
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 sm:px-6 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-center mb-8">
            Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group surface-card rounded-xl px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between font-medium text-[15px]">
                  <span>{item.q}</span>
                  <span className="ml-4 text-[var(--muted-foreground)] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[14px] text-[var(--muted-foreground)] leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
