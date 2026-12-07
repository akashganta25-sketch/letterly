import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || "https://letterly-mail.vercel.app"),
  title: "Letterly · Run your newsletter 83% cheaper than beehiiv",
  description:
    "You pay for the emails you send, not for dormant subscribers. At 4,000 subscribers, Letterly is 83% cheaper than beehiiv and 75% cheaper than MailCheap. From $19 a month.",
  openGraph: {
    title: "Letterly · Run your newsletter 83% cheaper than beehiiv",
    description:
      "Pay for the emails you send, not dormant subscribers. Built-in MCP server for Claude, Cursor & ChatGPT. From $19/mo.",
    siteName: "Letterly",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Letterly · Run your newsletter 83% cheaper than beehiiv",
    description:
      "Pay for the emails you send, not dormant subscribers. From $19/mo with native AI/MCP support.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-neutral-900">
        {children}
      </body>
    </html>
  );
}
