import React from "react";
import Link from "next/link";
import { Terminal, KeyRound, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 mx-auto max-w-4xl px-4 sm:px-6 py-16 w-full space-y-10">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--secondary)] px-3 py-1 text-[12px] font-medium mb-3">
            <Sparkles className="h-3.5 w-3.5" /> REST API v1 & MCP Server
          </div>
          <h1 className="text-4xl font-semibold tracking-tight">API & AI Agent Reference</h1>
          <p className="mt-3 text-[15px] text-[var(--muted-foreground)]">
            Authenticate with a <code className="rounded bg-[var(--secondary)] px-1.5 py-0.5 text-[13px]">mc_live_...</code>{" "}
            key from your{" "}
            <Link href="/dashboard/api-keys" className="underline underline-offset-4 text-[var(--foreground)]">
              API Keys dashboard
            </Link>
            . Included on every plan starting at $19/mo.
          </p>
        </div>

        <section className="surface-card rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Terminal className="h-5 w-5" /> MCP Server Endpoint (<code className="text-[15px]">POST /api/mcp</code>)
          </h2>
          <p className="text-[14px] text-[var(--muted-foreground)]">
            Connect Claude Desktop, Cursor, ChatGPT, or Codex directly to your MailCheap workspace. Exposed tools:{" "}
            <code>create_campaign</code>, <code>schedule_campaign</code>, <code>get_campaign_report</code>, and{" "}
            <code>import_contacts</code>.
          </p>
          <pre className="rounded-xl bg-neutral-950 text-neutral-100 p-4 text-[12.5px] overflow-x-auto font-mono">
{`{
  "mcpServers": {
    "mailcheap": {
      "url": "https://your-domain.com/api/mcp",
      "headers": {
        "Authorization": "Bearer mc_live_your_key_here"
      }
    }
  }
}`}
          </pre>
        </section>

        <section className="surface-card rounded-2xl p-6 space-y-5">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <KeyRound className="h-5 w-5" /> REST Endpoints
          </h2>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[13px] font-mono">
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-700 dark:text-emerald-400">
                POST
              </span>
              <span>/api/v1/contacts</span>
            </div>
            <pre className="rounded-xl bg-neutral-950 text-neutral-100 p-4 text-[12px] overflow-x-auto font-mono">
{`curl -X POST http://localhost:3000/api/v1/contacts \\
  -H "Authorization: Bearer mc_live_demo_83percentcheaperthanbeehiiv" \\
  -H "Content-Type: application/json" \\
  -d '{"email":"newreader@hey.com","first_name":"Alex","tags":["api"]}'`}
            </pre>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[13px] font-mono">
              <span className="rounded bg-blue-500/15 px-2 py-0.5 font-semibold text-blue-700 dark:text-blue-400">
                GET
              </span>
              <span>/api/v1/campaigns</span>
            </div>
            <pre className="rounded-xl bg-neutral-950 text-neutral-100 p-4 text-[12px] overflow-x-auto font-mono">
{`curl http://localhost:3000/api/v1/campaigns \\
  -H "Authorization: Bearer mc_live_demo_83percentcheaperthanbeehiiv"`}
            </pre>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[13px] font-mono">
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-700 dark:text-emerald-400">
                POST
              </span>
              <span>/api/v1/campaigns</span>
            </div>
            <pre className="rounded-xl bg-neutral-950 text-neutral-100 p-4 text-[12px] overflow-x-auto font-mono">
{`curl -X POST http://localhost:3000/api/v1/campaigns \\
  -H "Authorization: Bearer mc_live_demo_83percentcheaperthanbeehiiv" \\
  -H "Content-Type: application/json" \\
  -d '{"subject":"Weekly Roundup #42","preview_text":"Top 3 stories","content":"Hello subscribers!"}'`}
            </pre>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
