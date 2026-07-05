"use client";
import React from "react";

export interface CardProps {
  children: React.ReactNode;
  interactive?: boolean;
  selected?: boolean;
  padding?: string;
  as?: keyof React.JSX.IntrinsicElements;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Card — soft 16px rounding, low cool-tinted shadow, calm border.
 * `interactive` adds 2px hover lift; `selected` adds a brand ring.
 */
export function Card({
  children,
  interactive = false,
  selected = false,
  padding = "var(--space-5)",
  as: Tag = "div",
  onClick,
  style,
  className,
}: CardProps) {
  const [hover, setHover] = React.useState(false);
  return (
    <Tag
      onClick={onClick}
      onMouseEnter={() => interactive && setHover(true)}
      onMouseLeave={() => interactive && setHover(false)}
      className={className}
      style={{
        background: "var(--surface)",
        border: `1px solid ${selected ? "var(--brand)" : "var(--border)"}`,
        borderRadius: "var(--radius-lg)",
        boxShadow: selected
          ? "0 0 0 1px var(--brand), var(--shadow-md)"
          : hover
          ? "var(--shadow-md)"
          : "var(--shadow-sm)",
        padding,
        cursor: interactive ? "pointer" : "default",
        transform: hover ? "translateY(-2px)" : "none",
        transition:
          "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-fast) var(--ease-out)",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
