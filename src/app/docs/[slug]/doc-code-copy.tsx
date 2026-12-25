"use client";

import { useEffect } from "react";

export function DocCodeCopy() {
  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll<HTMLPreElement>("article.prose pre"));
    const cleanups: (() => void)[] = [];

    for (const pre of blocks) {
      if (pre.dataset.copyEnhanced === "true") continue;
      pre.dataset.copyEnhanced = "true";
      pre.classList.add("relative", "group");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy code block");
      btn.className =
        "absolute right-2.5 top-2.5 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-[#faf9f5] backdrop-blur-xs transition hover:bg-[#d97757] hover:border-[#d97757]";

      let timer: number | undefined;
      const onClick = async () => {
        const codeText = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
        try {
          await navigator.clipboard.writeText(codeText.trim());
          btn.textContent = "Copied";
          if (typeof window.omnipanel?.track === "function") {
            window.omnipanel.track("doc_code_copy", { path: window.location.pathname });
          }
          window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            btn.textContent = "Copy";
          }, 1800);
        } catch {
          btn.textContent = "Failed";
        }
      };

      btn.addEventListener("click", onClick);
      pre.appendChild(btn);
      cleanups.push(() => {
        window.clearTimeout(timer);
        btn.removeEventListener("click", onClick);
        btn.remove();
        delete pre.dataset.copyEnhanced;
      });
    }

    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  }, []);

  return null;
}
