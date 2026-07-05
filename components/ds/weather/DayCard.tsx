"use client";
import { Card } from "../core/Card";
import { Icon } from "../core/Icon";
import { ConditionIcon, WeatherCondition } from "./ConditionIcon";
import { ComfortBadge } from "./ComfortBadge";

export interface DayData {
  weekday: string;
  condition: WeatherCondition;
  night?: boolean;
  hi: number;
  lo: number;
  precip: number;
  wind: string;
  comfort: number;
}

export interface DayCardProps {
  day: DayData;
  weekend?: boolean;
  selected?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

/**
 * DayCard — one day in the 7-day forecast grid.
 * Weekday, condition icon, hi/lo °C, precip %, wind, comfort score.
 */
export function DayCard({ day, weekend = false, selected = false, onClick, style }: DayCardProps) {
  return (
    <Card
      interactive={!!onClick}
      selected={selected}
      padding="var(--space-4)"
      onClick={onClick}
      style={{ position: "relative", minWidth: 0, ...style }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <span
          style={{
            fontWeight: "var(--weight-semibold)",
            fontSize: "var(--text-base)",
            color: "var(--text)",
          }}
        >
          {day.weekday}
        </span>
        {weekend && (
          <span
            style={{
              fontSize: "var(--text-2xs)",
              fontWeight: "var(--weight-semibold)",
              letterSpacing: "var(--tracking-label)",
              textTransform: "uppercase",
              color: "var(--brand)",
            }}
          >
            Вихідні
          </span>
        )}
      </div>

      {/* Condition + hi/lo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 14,
        }}
      >
        <ConditionIcon condition={day.condition} night={day.night} size={38} />
        <div
          style={{
            textAlign: "right",
            fontFamily: "var(--font-mono)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span
            style={{
              fontSize: "var(--text-xl)",
              fontWeight: "var(--weight-bold)",
              color: "var(--text)",
            }}
          >
            {day.hi}°
          </span>
          <span
            style={{
              fontSize: "var(--text-md)",
              color: "var(--text-muted)",
              marginLeft: 6,
            }}
          >
            {day.lo}°
          </span>
        </div>
      </div>

      {/* Precip, wind, comfort */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontSize: "var(--text-xs)",
              color: "var(--text-secondary)",
            }}
          >
            <Icon name="Droplets" size={13} style={{ color: "var(--sky-400)" }} />
            <span className="tnum" style={{ fontFamily: "var(--font-mono)" }}>
              {day.precip}%
            </span>
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontSize: "var(--text-xs)",
              color: "var(--text-secondary)",
            }}
          >
            <Icon name="Wind" size={13} style={{ color: "var(--text-muted)" }} />
            <span className="tnum" style={{ fontFamily: "var(--font-mono)" }}>
              {day.wind}
            </span>
          </span>
        </div>
        <ComfortBadge value={day.comfort} size="sm" />
      </div>
    </Card>
  );
}
