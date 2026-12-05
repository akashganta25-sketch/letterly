# Letterly — Pay-Per-Email Newsletter Platform

Live URL: https://letterly-mail.vercel.app

Full-stack newsletter platform: pay for the emails you send, not dormant subscribers. Up to 83% cheaper than beehiiv and 75% cheaper than MailCheap.

## Features
- **Marketing & SEO**: Landing page (`/`), interactive pricing calculator (`/pricing`), competitor comparisons (`/compare/beehiiv`, `/compare/mailcheap`, `/compare/substack`, `/compare/kit`), 60-second migration guides (`/migrate/*`), API & MCP docs (`/api-docs`).
- **Database & Auth**: PostgreSQL (Neon) + Prisma with HTTP-only session cookies.
- **Dashboard (`/dashboard`)**: Overview, Campaigns slash-block editor with Desktop/Mobile Gmail preview, Contacts CRM + automatic CSV hygiene filter, Visual Automations, 8 Newsletter Themes, Custom Domains (DKIM/SPF/DMARC), API Keys, and Stripe Billing.
- **Stripe Payments**: Checkout (`/api/stripe/checkout`), Customer Portal (`/api/stripe/portal`), and Webhook sync (`/api/stripe/webhook`).
- **AI Agent MCP Server (`/api/mcp`)** & **REST API (`/api/v1/*`)**.

## Quick Start
```bash
npm install
npx prisma db push
npx tsx prisma/seed.ts
npm run dev
```

Demo account: `demo@letterly.ai` / `password123` (or click **One-click Demo Login** on `/sign-in`).
