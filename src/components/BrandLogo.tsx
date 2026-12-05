import React from "react";

export function BrandLogo({ size = 24 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-tight text-[var(--foreground)]">
      <svg
        width={size}
        height={size}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <rect width="28" height="28" rx="7" fill="currentColor" />
        <path
          d="M6.5 9.5L14 15L21.5 9.5M7.5 19.5H20.5C21.0523 19.5 21.5 19.0523 21.5 18.5V9.5C21.5 8.94772 21.0523 8.5 20.5 8.5H7.5C6.94772 8.5 6.5 8.94772 6.5 9.5V18.5C6.5 19.0523 6.94772 19.5 7.5 19.5Z"
          stroke="var(--primary-foreground)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[15px]">MailCheap</span>
    </span>
  );
}
