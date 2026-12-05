import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getThemeById } from "@/lib/themes";
import { EditorBlock } from "@/lib/email";
import { PublicSubscribeForm } from "@/components/PublicSubscribeForm";

export const dynamic = "force-dynamic";

export default async function PublicIssuePage({
  params,
}: {
  params: Promise<{ slug: string; issueSlug: string }>;
}) {
  const { slug, issueSlug } = await params;

  const newsletter = await prisma.newsletter.findUnique({
    where: { slug },
  });
  if (!newsletter) notFound();

  const issue = await prisma.campaign.findFirst({
    where: { newsletterId: newsletter.id, slug: issueSlug },
  });
  if (!issue) notFound();

  const theme = getThemeById(newsletter.themeId);
  const palette = theme.light;
  const headingClass = theme.headingFont === "serif" ? "font-editorial" : "";
  const blocks: EditorBlock[] = JSON.parse(issue.blocksJson || "[]");

  return (
    <div style={{ background: palette.bg, color: palette.text }} className="min-h-screen">
      <header style={{ borderColor: palette.border }} className="border-b">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link
            href={`/n/${newsletter.slug}`}
            className="inline-flex items-center gap-2 text-[14px] font-medium hover:opacity-75"
          >
            <ArrowLeft className="h-4 w-4" />
            {newsletter.name}
          </Link>
          <a
            href="#subscribe"
            style={{ background: palette.accent, color: palette.accentFg }}
            className="rounded-lg px-3.5 py-1.5 text-[13px] font-medium"
          >
            Subscribe
          </a>
        </div>
      </header>

      <article className="mx-auto max-w-2xl px-4 sm:px-6 py-14">
        <time className="text-[13px]" style={{ color: palette.muted }}>
          {issue.sentAt
            ? new Date(issue.sentAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })
            : "Draft preview"}
        </time>
        <h1 className={`mt-2 text-3xl sm:text-4xl font-semibold tracking-tight leading-tight ${headingClass}`}>
          {issue.subject}
        </h1>
        {issue.previewText && (
          <p className="mt-3 text-[17px] leading-relaxed" style={{ color: palette.muted }}>
            {issue.previewText}
          </p>
        )}

        <div className="mt-10 space-y-5 text-[16px] leading-relaxed">
          {blocks.map((block) => {
            if (block.type === "h1") {
              return (
                <h2 key={block.id} className={`text-2xl font-semibold tracking-tight pt-2 ${headingClass}`}>
                  {block.content}
                </h2>
              );
            }
            if (block.type === "h2") {
              return (
                <h3 key={block.id} className={`text-xl font-semibold tracking-tight pt-2 ${headingClass}`}>
                  {block.content}
                </h3>
              );
            }
            if (block.type === "box") {
              return (
                <div
                  key={block.id}
                  style={{ background: palette.surface, borderColor: palette.border }}
                  className="rounded-xl border p-5 text-[15px]"
                >
                  {block.content}
                </div>
              );
            }
            if (block.type === "quote") {
              return (
                <blockquote
                  key={block.id}
                  style={{ borderColor: palette.accent, color: palette.muted }}
                  className="border-l-2 pl-4 italic text-[17px]"
                >
                  {block.content}
                </blockquote>
              );
            }
            if (block.type === "divider") {
              return <hr key={block.id} style={{ borderColor: palette.border }} className="my-6" />;
            }
            if (block.type === "button") {
              return (
                <div key={block.id} className="pt-2">
                  <a
                    href={block.url || "#"}
                    style={{ background: palette.accent, color: palette.accentFg }}
                    className="inline-block rounded-lg px-5 py-2.5 text-[14px] font-medium"
                  >
                    {block.content}
                  </a>
                </div>
              );
            }
            return <p key={block.id}>{block.content}</p>;
          })}
        </div>

        <section
          id="subscribe"
          style={{ background: palette.surface, borderColor: palette.border }}
          className="mt-16 rounded-2xl border p-8 text-center"
        >
          <h2 className={`text-2xl font-semibold ${headingClass}`}>Subscribe to {newsletter.name}</h2>
          <p className="mt-2 mb-6 text-[14px]" style={{ color: palette.muted }}>
            {newsletter.description}
          </p>
          <PublicSubscribeForm
            slug={newsletter.slug}
            accent={palette.accent}
            accentFg={palette.accentFg}
            border={palette.border}
            surface={palette.bg}
          />
        </section>
      </article>
    </div>
  );
}
