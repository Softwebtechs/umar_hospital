"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyLinkButton({ link }: { link: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (insecure context) — silently ignore, link is shown on screen
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#2f56b5] px-6 py-3.5 text-sm font-bold text-[#2f56b5] transition hover:bg-[#eef3fd] sm:w-auto"
    >
      {copied ? (
        <Check className="h-4 w-4 text-[#4da028]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}
      {copied ? "Copied!" : "Copy Link"}
    </button>
  );
}
