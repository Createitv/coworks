"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    omnipanel?: {
      track?: (event: string, properties?: Record<string, string>) => void;
    };
    omni?: (command: string, ...args: unknown[]) => void;
  }
}

export function OmniPanelEvents() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const tracked = target?.closest<HTMLElement>("[data-track]");
      if (!tracked) return;

      const eventName = tracked.dataset.track?.trim();
      if (!eventName) return;

      const anchor = tracked.closest<HTMLAnchorElement>("a[href]");
      const props: Record<string, string> = {
        path: window.location.pathname,
      };
      if (anchor?.getAttribute("href")) {
        props.href = anchor.getAttribute("href")!.slice(0, 180);
      }
      const label = tracked.textContent?.replace(/\s+/g, " ").trim();
      if (label) {
        props.label = label.slice(0, 80);
      }

      if (typeof window.omnipanel?.track === "function") {
        window.omnipanel.track(eventName, props);
      } else if (typeof window.omni === "function") {
        window.omni("track", eventName, props);
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
