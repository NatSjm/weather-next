"use client";

import { useEffect, useState } from "react";

import { Switch } from "@/components/ds";
import type { I18nStrings } from "@/lib/i18n/types";

const STORAGE_KEY = "theme";

type ThemeMode = "light" | "dark";

interface ThemeToggleProps {
  strings: I18nStrings;
}

export function ThemeToggle({ strings }: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    return window.localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const checked = theme === "dark";
  const stateLabel = checked ? strings.themeDarkLabel : strings.themeLightLabel;

  const handleToggle = (next: boolean) => {
    const nextTheme: ThemeMode = next ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  };

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-3)",
      }}
    >
      <span
        className="tnum"
        style={{
          color: "var(--text-secondary)",
          fontFamily: "var(--font-sans)",
          fontSize: "var(--text-sm)",
        }}
      >
        {strings.themeToggleLabel}: {stateLabel}
      </span>
      <Switch
        checked={checked}
        onChange={handleToggle}
        label={strings.themeToggleLabel}
        id="theme-toggle"
      />
    </div>
  );
}
