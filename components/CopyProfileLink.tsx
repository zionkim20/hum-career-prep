"use client";

import { useState, useCallback } from "react";

interface CopyProfileLinkProps {
  slug: string;
  className?: string;
}

export default function CopyProfileLink({
  slug,
  className = "",
}: CopyProfileLinkProps) {
  const [copied, setCopied] = useState(false);

  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3013";
  const profileUrl = `${baseUrl}/p/${slug}`;

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = profileUrl;
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [profileUrl]);

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-lg border border-terra-clay/20 bg-white px-4 py-2 text-sm font-medium text-terra-clay transition-all hover:bg-terra-light hover:border-terra-clay/40 active:scale-[0.98]"
        aria-label="Copy profile link"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M10.5 1H3.5C2.67 1 2 1.67 2 2.5V11H3.5V2.5H10.5V1ZM12.5 4H6.5C5.67 4 5 4.67 5 5.5V13.5C5 14.33 5.67 15 6.5 15H12.5C13.33 15 14 14.33 14 13.5V5.5C14 4.67 13.33 4 12.5 4ZM12.5 13.5H6.5V5.5H12.5V13.5Z"
            fill="currentColor"
          />
        </svg>
        Copy profile link
      </button>

      {/* Toast notification */}
      <div
        role="status"
        aria-live="polite"
        className={`absolute left-1/2 -translate-x-1/2 -top-10 whitespace-nowrap rounded-lg bg-forest px-3 py-1.5 text-xs font-medium text-white shadow-hum-md transition-all duration-200 ${
          copied
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-1 pointer-events-none"
        }`}
      >
        Copied!
      </div>
    </div>
  );
}
