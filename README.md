# MailCheap — 1:1 Newsletter Platform

Full-stack newsletter platform modeled 1:1 after MailCheap (`mailcheap.ai`): pay for the emails you send, not dormant subscribers.

## What's Included
- **Marketing Site**: Landing page (`/`), interactive product showcase (Write, Schedule, Stats, Website, Automations), interactive pricing calculator (`/pricing`), competitor comparison (`/compare`), API & MCP docs (`/api-docs`).
- **Authentication & Database**: Email/password signup & sign-in with HTTP-only session cookies backed by Prisma + SQLite (`prisma/dev.db`, switchable to Postgres for cloud production).
- **Dashboard (`/dashboard`)**:
  - **Overview**: Active subscribers, open/click rates, monthly email quota meter, deliverability status.
  - **Campaigns & Rich Editor**: Slash-block editor (`h1`, `h2`, `paragraph`, `box`, `quote`, `button`, `divider`), Desktop/Mobile Gmail preview, test sends, scheduling, and live dispatch.
  - **Contacts CRM & Hygiene Import**: Search, filter, tags, and 1-minute CSV import (beehiiv / Substack / Mailchimp) with automatic typo (`gmial.com`), disposable-domain, and role-address filtering.
  - **Visual Automations**: Trigger → Email → Wait → Condition (Yes/No) flow builder.
  - **Newsletter & 8 Themes**: Classic, Broadsheet, Midnight, Garden, Sunset, Studio, Ink, Paper.
  - **Custom Domains**: DKIM, SPF, Return-Path, and DMARC records + DNS verification.
  - **API Keys & AI Agents**: `mc_live_...` keys powering REST `/api/v1/*` and MCP JSON-RPC `/api/mcp`.
- **Public Newsletter Website (`/n/[slug]` & `/n/[slug]/[issueSlug]`)**: Themed, SEO-friendly archive and working subscribe form.

## Quick Start
```bash
npm install
npm run db:push
npm run db:seed
npm run dev
```

Demo account: `demo@mailcheap.ai` / `password123` (or click **One-click Demo Login** on `/sign-in`).

## Public Launch
1. Configure `.env` (set `SESSION_SECRET`, `APP_URL`, and optional `SMTP_HOST`/`SMTP_USER`/`SMTP_PASS` for live email delivery via Resend, Postmark, or SES).
2. For Postgres in production (Neon / Supabase / Railway), change `provider = "postgresql"` in `prisma/schema.prisma`, set `DATABASE_URL`, and run `npx prisma db push`.
3. Deploy with `vercel --prod` or `npm run build && npm start`.
