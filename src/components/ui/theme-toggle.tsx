"use client";

import React, { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "color-scheme";

function getStoredScheme(): "light" | "dark" {
  try {
    return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function applyMetaScheme(scheme: "light" | "dark") {
  if (typeof document === "undefined") return;
  const metas = Array.from(
    document.querySelectorAll<HTMLMetaElement>('meta[name="color-scheme"]')
  );

  if (metas.length === 0) {
    const meta = document.createElement("meta");
    meta.name = "color-scheme";
    meta.content = scheme;
    document.head.prepend(meta);
    return;
  }

  metas[0].content = scheme;
  for (let i = 1; i < metas.length; i++) {
    metas[i].remove();
  }
}

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({
  className = "",
  showLabel = false,
}: ThemeToggleProps) {
  // Sync stored scheme on mount (defaulting to light) & across open tabs
  useEffect(() => {
    applyMetaScheme(getStoredScheme());

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) {
        applyMetaScheme(e.newValue === "dark" ? "dark" : "light");
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleToggle = () => {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    const current: "light" | "dark" =
      meta?.content === "dark" ? "dark" : "light";
    const target: "light" | "dark" = current === "dark" ? "light" : "dark";

    try {
      if (target === "dark") {
        localStorage.setItem(STORAGE_KEY, "dark");
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Still apply in-memory even if storage is blocked
    }
    applyMetaScheme(target);
  };

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={handleToggle}
        className={`w-full flex items-center justify-between p-3 rounded-2xl bg-[#F1F6FA] dark:bg-white/[0.04] hover:bg-[#E4EEF7] dark:hover:bg-[#132338] border border-[#103A5E]/12 dark:border-[#5EC2F0]/18 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0587CA] dark:focus-visible:outline-[#06B6D4] ${className}`}
      >
        <span className="if-dark inline-flex items-center gap-3 text-sm font-medium text-white">
          <span className="w-8 h-8 rounded-xl bg-[#132338] border border-[#5EC2F0]/20 flex items-center justify-center text-[#5EC2F0]">
            <Sun className="w-4 h-4" aria-hidden="true" />
          </span>
          <span>Switch to Light Mode</span>
        </span>
        <span className="if-light inline-flex items-center gap-3 text-sm font-medium text-[#10192B]">
          <span className="w-8 h-8 rounded-xl bg-white border border-[#103A5E]/15 flex items-center justify-center text-[#0587CA]">
            <Moon className="w-4 h-4" aria-hidden="true" />
          </span>
          <span>Switch to Dark Mode</span>
        </span>
        <span className="if-dark text-[11px] font-mono uppercase tracking-wider text-[#4DC9A0] px-2 py-0.5 rounded-md bg-[#4DC9A0]/12 border border-[#4DC9A0]/25">
          Dark
        </span>
        <span className="if-light text-[11px] font-mono uppercase tracking-wider text-[#0369A1] px-2 py-0.5 rounded-md bg-[#0587CA]/10 border border-[#0587CA]/25">
          Light
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F1F6FA] dark:bg-white/[0.06] hover:bg-[#E3EFFA] dark:hover:bg-[#132338] border border-[#103A5E]/15 dark:border-[#5EC2F0]/22 text-[#103A5E] dark:text-[#5EC2F0] hover:text-[#0587CA] dark:hover:text-[#06B6D4] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0587CA] dark:focus-visible:outline-[#06B6D4] ${className}`}
    >
      <span className="if-dark inline-flex items-center justify-center">
        <Sun className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
        <span className="visually-hidden">Switch to light mode</span>
      </span>
      <span className="if-light inline-flex items-center justify-center">
        <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
        <span className="visually-hidden">Switch to dark mode</span>
      </span>
    </button>
  );
}

export default ThemeToggle;
