"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyTextButton({
  text,
  label = "Copy",
  trackEvent = "resource_copy",
}: {
  text: string;
  label?: string;
  trackEvent?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (typeof window.omnipanel?.track === "function") {
        window.omnipanel.track(trackEvent, { path: window.location.pathname });
      }
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[#e8e6dc] bg-white px-2.5 py-1 text-xs font-semibold text-[#141413] transition hover:border-[#d97757] hover:text-[#c15f3c] dark:border-white/15 dark:bg-white/5 dark:text-[#faf9f5] dark:hover:border-[#d97757]"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-[#c15f3c]" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}
