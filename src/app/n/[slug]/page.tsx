import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getThemeById } from "@/lib/themes";
import { PublicSubscribeForm } from "@/components/PublicSubscribeForm";

export const dynamic = "force-dynamic";

export default async function PublicNewsletterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const newsletter = await prisma.newsletter.findUnique({
    where: { slug },
    include: {
      campaigns: {
        where: { status: "sent", isPublicWeb: true },
        orderBy: { sentAt: "desc" },
      },
    },
  });

  if (!newsletter) notFound();

  const theme = getThemeById(newsletter.themeId);
  const palette = theme.light;
  const headingClass = theme.headingFont === "serif" ? "font-editorial" : "";

  return (
    <div style={{ background: palette.bg, color: palette.text }} className="min-h-screen">
      <header style={{ borderColor: palette.border }} className="border-b">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link href={`/n/${newsletter.slug}`} className={`text-lg font-semibold tracking-tight ${headingClass}`}>
            {newsletter.name}
          </Link>
          <a
            href="#subscribe"
            style={{ background: palette.accent, color: palette.accentFg }}
            className="rounded-lg px-3.5 py-1.5 text-[13px] font-medium hover:opacity-90"
          >
            Subscribe
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
        <section id="subscribe" className="text-center pb-14 border-b" style={{ borderColor: palette.border }}>
          <h1 className={`text-4xl sm:text-5xl font-semibold tracking-tight ${headingClass}`}>
            {newsletter.name}
          </h1>
          {newsletter.description && (
            <p className="mt-4 text-[16px] max-w-xl mx-auto leading-relaxed" style={{ color: palette.muted }}>
              {newsletter.description}
            </p>
          )}
          <div className="mt-7">
            <PublicSubscribeForm
              slug={newsletter.slug}
              accent={palette.accent}
              accentFg={palette.accentFg}
              border={palette.border}
              surface={palette.surface}
            />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-[12px] font-semibold uppercase tracking-wider mb-6" style={{ color: palette.muted }}>
            Recent Issues ({newsletter.campaigns.length})
          </h2>

          {newsletter.campaigns.length === 0 ? (
            <p style={{ color: palette.muted }} className="text-[14px]">
              No published issues yet. Subscribe above to get the first one!
            </p>
          ) : (
            <div className="divide-y" style={{ borderColor: palette.border }}>
              {newsletter.campaigns.map((issue) => (
                <article key={issue.id} className="py-6 first:pt-0">
                  <Link href={`/n/${newsletter.slug}/${issue.slug}`} className="group block">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className={`text-xl font-semibold group-hover:opacity-75 transition-opacity ${headingClass}`}>
                        {issue.subject}
                      </h3>
                      <time className="text-[12.5px] shrink-0" style={{ color: palette.muted }}>
                        {issue.sentAt
                          ? new Date(issue.sentAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : ""}
                      </time>
                    </div>
                    {issue.previewText && (
                      <p className="mt-1.5 text-[14.5px] leading-relaxed" style={{ color: palette.muted }}>
                        {issue.previewText}
                      </p>
                    )}
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
