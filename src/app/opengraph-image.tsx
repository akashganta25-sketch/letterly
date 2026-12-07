import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Letterly — Run your newsletter 83% cheaper than beehiiv";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          color: "#fafafa",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 11,
                background: "#fafafa",
                color: "#0a0a0a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              L
            </div>
            <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>Letterly</span>
          </div>
          <div
            style={{
              background: "rgba(16, 185, 129, 0.16)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              color: "#34d399",
              padding: "10px 20px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            From $19/mo · Pay per email
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 980,
            }}
          >
            Run your newsletter up to 83% cheaper than beehiiv &amp; MailCheap
          </div>
          <div style={{ fontSize: 26, color: "#a1a1a1", maxWidth: 880 }}>
            Pay only for the emails you send—not dormant subscribers. Built-in MCP server for Claude, Cursor &amp; ChatGPT.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #262626",
            paddingTop: 28,
            fontSize: 22,
            color: "#a1a1a1",
          }}
        >
          <span>letterly-mail.vercel.app</span>
          <span style={{ color: "#fafafa", fontWeight: 600 }}>Zero &ldquo;Powered by&rdquo; badge · 8 Themes · Free CSV Migration</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
