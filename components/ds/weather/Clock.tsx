"use client";
import { useEffect, useState } from "react";
import { Icon } from "../core/Icon";

export interface ClockProps {
  timeZone?: string;
  withIcon?: boolean;
  withDate?: boolean;
  style?: React.CSSProperties;
}

/**
 * Clock — compact accessible live local-time clock for the header (FR-CLOCK-01).
 * Updates every second in tabular mono so the width stays steady.
 */
export function Clock({ timeZone, withIcon = true, withDate = false, style }: ClockProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const tzOpts = timeZone ? { timeZone } : {};
  const timeFmt = new Intl.DateTimeFormat("uk-UA", {
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, ...tzOpts,
  });
  const dateFmt = new Intl.DateTimeFormat("uk-UA", {
    weekday: "short", day: "numeric", month: "short", ...tzOpts,
  });

  const time = now ? timeFmt.format(now) : "--:--:--";
  const date = now ? dateFmt.format(now) : "";

  return (
    <span
      role="timer"
      aria-live="off"
      aria-label={`Місцевий час ${time}`}
      style={{ display: "inline-flex", alignItems: "center", gap: 8, ...style }}
    >
      {withIcon && <Icon name="Clock" size={16} style={{ color: "var(--text-muted)" }} />}
      {withDate && (
        <span style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>{date}</span>
      )}
      <span
        className="tnum"
        style={{
          fontFamily: "var(--font-mono)",
          fontVariantNumeric: "tabular-nums",
          fontWeight: "var(--weight-medium)",
          fontSize: "var(--text-sm)",
          color: "var(--text)",
          letterSpacing: "0.02em",
        }}
      >
        {time}
      </span>
    </span>
  );
}
