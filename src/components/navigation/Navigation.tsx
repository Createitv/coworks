"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { GuideLinks } from "./GuideLinks";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const dark = localStorage.getItem("theme") === "dark";
    setDarkMode(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  function onToggleTheme() {
    const next = !isDarkMode;
    setDarkMode(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  }

  return (
    <nav
      aria-label="Main navigation"
      className="sticky top-0 z-30 border-b border-[#e8e6dc] bg-[#faf9f5]/92 backdrop-blur-md dark:border-white/10 dark:bg-[#141413]/90"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <BrandMark className="h-9 w-9 shrink-0 shadow-xs" />
          <div>
            <p className="font-serif text-base font-semibold tracking-tight text-[#141413] dark:text-[#faf9f5]">
              Coworks.dev
            </p>
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#141413]/55 dark:text-[#faf9f5]/55">
              Independent guide
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          <GuideLinks />
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/library"
            data-track="nav_find_resources"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#d97757] px-3.5 text-xs font-semibold text-[#faf9f5] transition hover:bg-[#c15f3c]"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            Find resources
          </Link>
          <button
            onClick={onToggleTheme}
            className="flex h-9 items-center gap-1.5 rounded-full border border-[#e8e6dc] bg-white/70 px-3 text-xs font-semibold text-[#141413] transition hover:border-[#141413]/35 dark:border-white/15 dark:bg-white/5 dark:text-[#faf9f5] dark:hover:border-white/40"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <>
                <Sun className="h-3.5 w-3.5" /> Light
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" /> Dark
              </>
            )}
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full border border-[#e8e6dc] p-2 text-[#141413] dark:border-white/15 dark:text-[#faf9f5] lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#e8e6dc] bg-[#faf9f5] px-4 py-4 dark:border-white/10 dark:bg-[#141413] lg:hidden">
          <GuideLinks mobile onNavigate={() => setIsOpen(false)} />
          <div className="mt-4 flex flex-col gap-3">
            <button
              onClick={() => {
                onToggleTheme();
                setIsOpen(false);
              }}
              className="flex items-center justify-center gap-2 rounded-full border border-[#e8e6dc] px-4 py-2.5 text-sm font-semibold text-[#141413] dark:border-white/15 dark:text-[#faf9f5]"
            >
              {isDarkMode ? (
                <>
                  <Sun className="h-4 w-4" /> Switch to light mode
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" /> Switch to dark mode
                </>
              )}
            </button>
            <Link
              href="/docs/setup"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-[#141413] px-4 py-2.5 text-center text-sm font-semibold text-[#faf9f5] dark:bg-[#faf9f5] dark:text-[#141413]"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
