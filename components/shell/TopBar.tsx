import Image from "next/image";

import type { I18nStrings } from "@/lib/i18n/types";

import { ThemeToggle } from "./ThemeToggle";

interface TopBarProps {
  strings: I18nStrings;
}

export function TopBar({ strings }: TopBarProps) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        borderBottom: "1px solid var(--border)",
        background: "color-mix(in oklab, var(--surface) 92%, transparent)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        style={{
          maxWidth: "var(--content-max)",
          margin: "0 auto",
          padding: "var(--space-4) var(--gutter)",
          display: "grid",
          gap: "var(--space-3)",
          alignItems: "center",
          gridTemplateColumns: "auto 1fr auto",
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-3)" }}>
          <Image src="/logo-mark.svg" alt="Логотип Надворі" width={32} height={32} priority />
          <Image src="/logo-wordmark.svg" alt="Надворі" width={126} height={26} priority />
        </div>

        <div
          className="tnum"
          aria-label={strings.clockSlotLabel}
          style={{
            justifySelf: "center",
            border: "1px dashed var(--border-strong)",
            borderRadius: "var(--radius-pill)",
            padding: "var(--space-2) var(--space-4)",
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-xs)",
            color: "var(--text-muted)",
            whiteSpace: "nowrap",
          }}
        >
          {strings.clockSlotLabel}
        </div>

        <ThemeToggle strings={strings} />
      </div>
    </header>
  );
}
