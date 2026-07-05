"use client";
import { icons, LucideProps } from "lucide-react";

export interface IconProps {
  name: string;
  size?: number;
  stroke?: number;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Icon — thin wrapper over lucide-react at the brand's calm 1.75 stroke.
 * Colour follows currentColor.
 */
export function Icon({ name, size = 20, stroke = 1.75, label, className = "", style = {} }: IconProps) {
  const LucideIcon = icons[name as keyof typeof icons] as React.ComponentType<LucideProps> | undefined;
  if (!LucideIcon) return null;

  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        flex: "none",
        color: "currentColor",
        ...style,
      }}
    >
      <LucideIcon size={size} strokeWidth={stroke} />
    </span>
  );
}
