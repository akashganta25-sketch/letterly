import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.user.findUnique({ where: { email: "demo@mailcheap.ai" } });
  if (existing) {
    console.log("Demo workspace already seeded.");
    return;
  }

  const passwordHash = await bcrypt.hash("password123", 10);

  const user = await prisma.user.create({
    data: {
      email: "demo@mailcheap.ai",
      name: "Marc",
      passwordHash,
      plan: "starter",
      billingCycle: "monthly",
      emailsSentThisMonth: 12480,
    },
  });

  const newsletter = await prisma.newsletter.create({
    data: {
      userId: user.id,
      name: "Unicorne",
      slug: "unicorne",
      description: "The fastest growing startups on TrustMRR, every week. Every number is verified revenue.",
      fromName: "Unicorne",
      fromEmail: "hello@unicorne.mailcheap.ai",
      themeId: "classic",
      accentColor: "#171717",
      headingFont: "sans",
      customDomain: "unicor.ne",
      domainVerified: true,
      dkimVerified: true,
      spfVerified: true,
      dmarcVerified: true,
      doubleOptIn: true,
      welcomeEmailEnabled: true,
    },
  });

  const sampleContacts = [
    { email: "sofia@hey.com", firstName: "Sofia", company: "Acme Studio", status: "active", tags: ["design", "guide", "customer"], opens: 12, clicks: 5, received: 13 },
    { email: "marc@fastmail.com", firstName: "Marc", company: "ShipFast", status: "active", tags: ["founder", "vip"], opens: 14, clicks: 8, received: 14 },
    { email: "mei@icloud.com", firstName: "Mei", company: "Lumen Labs", status: "active", tags: ["design"], opens: 9, clicks: 3, received: 11 },
    { email: "jonas@posteo.de", firstName: "Jonas", company: "Nordic Dev", status: "active", tags: ["developer", "api"], opens: 8, clicks: 4, received: 10 },
    { email: "amara@gmail.com", firstName: "Amara", company: "Kora Media", status: "active", tags: ["newsletter", "growth"], opens: 11, clicks: 6, received: 12 },
    { email: "arjun@proton.me", firstName: "Arjun", company: "Stackwise", status: "active", tags: ["founder", "ai"], opens: 7, clicks: 2, received: 9 },
    { email: "claire@hey.com", firstName: "Claire", company: "Atelier Studio", status: "active", tags: ["design"], opens: 10, clicks: 4, received: 12 },
    { email: "lucas@gmail.com", firstName: "Lucas", company: "MetricFlow", status: "active", tags: ["saas"], opens: 6, clicks: 1, received: 10 },
    { email: "elena@fastmail.com", firstName: "Elena", company: "Verve AI", status: "active", tags: ["ai", "vip"], opens: 13, clicks: 7, received: 13 },
    { email: "ben@icloud.com", firstName: "Ben", company: "IndieForge", status: "active", tags: ["founder"], opens: 5, clicks: 2, received: 8 },
    { email: "chloe@hey.com", firstName: "Chloe", company: "Paperclip", status: "active", tags: ["guide"], opens: 9, clicks: 3, received: 10 },
    { email: "david@outlook.com", firstName: "David", company: "Northstar", status: "cleaned", tags: ["dormant"], opens: 0, clicks: 0, received: 6 },
    { email: "sara@gmail.com", firstName: "Sara", company: "Brightline", status: "unsubscribed", tags: ["newsletter"], opens: 2, clicks: 0, received: 5 },
    { email: "noah@proton.me", firstName: "Noah", company: "Beacon", status: "active", tags: ["developer"], opens: 8, clicks: 3, received: 9 },
    { email: "priya@hey.com", firstName: "Priya", company: "Cloudcraft", status: "active", tags: ["saas", "customer"], opens: 11, clicks: 5, received: 11 },
  ];

  for (let i = 0; i < sampleContacts.length; i++) {
    const c = sampleContacts[i];
    await prisma.contact.create({
      data: {
        newsletterId: newsletter.id,
        email: c.email,
        firstName: c.firstName,
        company: c.company,
        status: c.status,
        tagsJson: JSON.stringify(c.tags),
        fieldsJson: JSON.stringify({ source: i % 2 === 0 ? "website" : "api" }),
        emailsReceived: c.received,
        opensCount: c.opens,
        clicksCount: c.clicks,
        subscribedAt: new Date(Date.now() - (i + 1) * 86400_000 * 3),
        lastOpenedAt: c.opens > 0 ? new Date(Date.now() - i * 86400_000) : null,
      },
    });
  }

  await prisma.segment.createMany({
    data: [
      {
        newsletterId: newsletter.id,
        name: "Engaged readers",
        description: "Opened at least 50% of recent issues",
        filterJson: JSON.stringify({ minOpenRate: 50, status: "active" }),
      },
      {
        newsletterId: newsletter.id,
        name: "Founders & VIPs",
        description: "Tagged with founder or vip",
        filterJson: JSON.stringify({ tags: ["founder", "vip"] }),
      },
    ],
  });

  const blocks1 = [
    { id: "b1", type: "h1", content: "Fastest growing startups of the week" },
    { id: "b2", type: "paragraph", content: "Hi friend, every week I pick the 3 startups on TrustMRR that grew the most. Every number is verified revenue." },
    { id: "b3", type: "box", content: "This week's 3: Camzy (Tesla app, $3K/mo), ChateasyAI ($5,310 in 30 days after 4 months at $0), and WeddX (Premiere Pro plugin, grew 1,906% to $12K/mo)." },
    { id: "b4", type: "h2", content: "1. Camzy — $3K/month for Tesla owners" },
    { id: "b5", type: "paragraph", content: "Built in a single weekend after the founder realized Tesla's built-in dashcam viewer was painful on mobile. 92% of traffic came from two Reddit threads." },
    { id: "b6", type: "h2", content: "2. ChateasyAI — $5,310 in 30 days" },
    { id: "b7", type: "paragraph", content: "Four months at $0 MRR, then one positioning change targeting Shopify support teams turned it into a rocket ship." },
    { id: "b8", type: "paragraph", content: "Reply to this email — I read every answer." },
  ];

  const blocks2 = [
    { id: "c1", type: "h1", content: "This AI chat tool just hit 3,364% growth" },
    { id: "c2", type: "paragraph", content: "Most founders quit right before distribution clicks. Here is the exact playbook that took a solo founder from $180/mo to $6,200/mo in six weeks." },
    { id: "c3", type: "quote", content: "Ship ugly, talk to 10 customers a day, and stop paying $380/month for dormant email subscribers." },
    { id: "c4", type: "paragraph", content: "Full breakdown of landing page conversion rates, pricing tiers, and retention curves inside." },
  ];

  const blocks3 = [
    { id: "d1", type: "h1", content: "Is SaaS dead? Verified numbers say no." },
    { id: "d2", type: "paragraph", content: "We analyzed 1,400 indie SaaS products with verified Stripe revenue. Micro-SaaS tools solving one narrow workflow are growing faster than ever." },
    { id: "d3", type: "box", content: "Median time to first $1,000 MRR dropped from 11 months in 2023 to 4.2 months in 2026." },
  ];

  await prisma.campaign.createMany({
    data: [
      {
        newsletterId: newsletter.id,
        subject: "3 startups that grew over 1,000%",
        previewText: "A Tesla app, an AI chat tool and a wedding video plugin.",
        slug: "3-startups-that-grew-over-1000-percent",
        blocksJson: JSON.stringify(blocks1),
        status: "sent",
        sentAt: new Date(Date.now() - 86400_000 * 3),
        isPublicWeb: true,
        totalSent: 15541,
        totalDelivered: 15510,
        totalOpened: 7538,
        totalClicked: 1072,
        totalBounced: 31,
        totalUnsubscribed: 32,
        spamComplaints: 1,
      },
      {
        newsletterId: newsletter.id,
        subject: "This AI chat tool just hit 3,364% growth!",
        previewText: "Four months at $0, then one positioning change changed everything.",
        slug: "this-ai-chat-tool-just-hit-3364-growth",
        blocksJson: JSON.stringify(blocks2),
        status: "sent",
        sentAt: new Date(Date.now() - 86400_000 * 10),
        isPublicWeb: true,
        totalSent: 14920,
        totalDelivered: 14891,
        totalOpened: 7102,
        totalClicked: 985,
        totalBounced: 29,
        totalUnsubscribed: 28,
        spamComplaints: 0,
      },
      {
        newsletterId: newsletter.id,
        subject: "Is SaaS dead?",
        previewText: "We checked 1,400 verified Stripe accounts to find out.",
        slug: "is-saas-dead",
        blocksJson: JSON.stringify(blocks3),
        status: "sent",
        sentAt: new Date(Date.now() - 86400_000 * 17),
        isPublicWeb: true,
        totalSent: 14210,
        totalDelivered: 14184,
        totalOpened: 6890,
        totalClicked: 912,
        totalBounced: 26,
        totalUnsubscribed: 21,
        spamComplaints: 0,
      },
      {
        newsletterId: newsletter.id,
        subject: "How 4 solo founders hit $20K/mo without ads",
        previewText: "Organic distribution loops you can copy this weekend.",
        slug: "4-solo-founders-20k-without-ads",
        blocksJson: JSON.stringify([
          { id: "e1", type: "h1", content: "How 4 solo founders hit $20K/mo without ads" },
          { id: "e2", type: "paragraph", content: "Drafting Sunday's issue — press / to insert headings, callout boxes, quotes, or buttons." },
        ]),
        status: "draft",
        isPublicWeb: true,
      },
    ],
  });

  await prisma.automation.createMany({
    data: [
      {
        newsletterId: newsletter.id,
        name: "Welcome series",
        triggerType: "subscriber_joined",
        status: "active",
        enrolledCount: 1842,
        completedCount: 1690,
        stepsJson: JSON.stringify([
          { id: "s1", type: "trigger", label: "When someone joins the newsletter" },
          { id: "s2", type: "email", label: "Email 1 · right away", subject: "Welcome to Unicorne" },
          { id: "s3", type: "wait", label: "Wait 2 days", days: 2 },
          {
            id: "s4",
            type: "condition",
            label: "If they opened the email before",
            yesLabel: "Email 2: Your first three reads",
            noLabel: "Email 2: In case you missed it",
          },
        ]),
      },
      {
        newsletterId: newsletter.id,
        name: "Automatic list cleanup",
        triggerType: "inactive_60d",
        status: "active",
        enrolledCount: 312,
        completedCount: 298,
        stepsJson: JSON.stringify([
          { id: "c1", type: "trigger", label: "When reader ignores 8 issues in a row" },
          { id: "c2", type: "email", label: "Re-engagement email", subject: "Still want to hear from Unicorne?" },
          { id: "c3", type: "wait", label: "Wait 7 days", days: 7 },
          {
            id: "c4",
            type: "condition",
            label: "If they clicked or opened",
            yesLabel: "Keep active on list",
            noLabel: "Pause sending (never deleted)",
          },
        ]),
      },
    ],
  });

  const demoRawKey = "mc_live_demo_83percentcheaperthanbeehiiv";
  const keyHash = crypto.createHash("sha256").update(demoRawKey).digest("hex");
  await prisma.apiKey.create({
    data: {
      userId: user.id,
      name: "Claude Code & Cursor MCP",
      keyHash,
      keyPrefix: "mc_live_demo_8…",
      lastUsedAt: new Date(Date.now() - 3600_000 * 2),
    },
  });

  console.log("Seeded demo workspace: demo@mailcheap.ai / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
