"use client";
import { Icon } from "../core/Icon";

export type WeatherCondition = "clear" | "partly" | "cloudy" | "fog" | "drizzle" | "rain" | "snow" | "storm";

const MAP: Record<WeatherCondition, { day: string; night: string; uk: string }> = {
  clear:   { day: "Sun",          night: "Moon",         uk: "Ясно" },
  partly:  { day: "CloudSun",     night: "CloudMoon",    uk: "Мінлива хмарність" },
  cloudy:  { day: "Cloud",        night: "Cloud",        uk: "Хмарно" },
  fog:     { day: "CloudFog",     night: "CloudFog",     uk: "Туман" },
  drizzle: { day: "CloudDrizzle", night: "CloudDrizzle", uk: "Мряка" },
  rain:    { day: "CloudRain",    night: "CloudRain",    uk: "Дощ" },
  snow:    { day: "CloudSnow",    night: "CloudSnow",    uk: "Сніг" },
  storm:   { day: "CloudLightning", night: "CloudLightning", uk: "Гроза" },
};

export interface ConditionIconProps {
  condition?: WeatherCondition;
  night?: boolean;
  size?: number;
  tone?: "auto" | "muted" | "brand" | "inherit";
  style?: React.CSSProperties;
}

/**
 * ConditionIcon — maps a weather condition to the correct Lucide glyph
 * with an accessible Ukrainian name. Single source of truth for condition icons.
 */
export function ConditionIcon({
  condition = "clear",
  night = false,
  size = 24,
  tone = "auto",
  style,
}: ConditionIconProps) {
  const entry = MAP[condition] ?? MAP.clear;
  const name = night ? entry.night : entry.day;

  const color =
    tone === "auto"
      ? condition === "clear" && !night
        ? "var(--accent)"
        : night
        ? "var(--sky-300)"
        : "var(--text-secondary)"
      : tone === "muted"
      ? "var(--text-muted)"
      : tone === "brand"
      ? "var(--brand)"
      : "currentColor";

  return (
    <Icon name={name} size={size} label={entry.uk} style={{ color, ...style }} />
  );
}

ConditionIcon.labelFor = (condition: WeatherCondition) =>
  (MAP[condition] ?? MAP.clear).uk;
