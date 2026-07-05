"use client";
import React from "react";
import { Icon } from "./Icon";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  icon?: string;
  size?: "md" | "lg";
  loading?: boolean;
  inputStyle?: React.CSSProperties;
  containerStyle?: React.CSSProperties;
}

/**
 * Input — single-line text field on a sunken surface with a calm focus ring.
 * City search uses `icon="Search"` and `loading` while geocoding.
 */
export function Input({
  icon,
  size = "md",
  loading = false,
  inputStyle,
  containerStyle,
  disabled,
  ...rest
}: InputProps) {
  const [focus, setFocus] = React.useState(false);
  const heights: Record<string, string> = { md: "var(--control-h)", lg: "var(--control-h-lg)" };
  const fs: Record<string, string> = { md: "var(--text-sm)", lg: "var(--text-md)" };
  const iconSize = size === "lg" ? 20 : 18;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        height: heights[size],
        padding: "0 14px",
        background: "var(--surface-sunken)",
        border: `1px solid ${focus ? "var(--brand)" : "var(--border)"}`,
        borderRadius: "var(--radius-md)",
        boxShadow: focus ? "var(--focus-ring)" : "var(--shadow-inset)",
        transition: "var(--transition-control)",
        opacity: disabled ? 0.55 : 1,
        ...containerStyle,
      }}
    >
      {icon && (
        <Icon
          name={icon}
          size={iconSize}
          style={{ color: focus ? "var(--brand)" : "var(--text-muted)" }}
        />
      )}
      <input
        disabled={disabled}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          flex: 1,
          minWidth: 0,
          border: "none",
          outline: "none",
          background: "transparent",
          fontFamily: "var(--font-sans)",
          fontSize: fs[size],
          color: "var(--text)",
          ...inputStyle,
        }}
        {...rest}
      />
      {loading && (
        <span
          aria-hidden="true"
          style={{
            width: 14,
            height: 14,
            flex: "none",
            border: "2px solid var(--border-strong)",
            borderTopColor: "var(--brand)",
            borderRadius: "50%",
            animation: "nadv-spin 0.7s linear infinite",
          }}
        />
      )}
    </div>
  );
}
