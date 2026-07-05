import { Input } from "@/components/ds";
import type { I18nStrings } from "@/lib/i18n/types";

interface EmptyStateProps {
  strings: I18nStrings;
}

export function EmptyState({ strings }: EmptyStateProps) {
  return (
    <section
      aria-labelledby="shell-empty-heading"
      style={{
        width: "100%",
        minHeight: "calc(100dvh - 220px)",
        display: "grid",
        placeItems: "center",
        padding: "var(--space-8) var(--gutter)",
      }}
    >
      <div
        style={{
          width: "min(100%, 660px)",
          display: "grid",
          gap: "var(--space-5)",
          textAlign: "center",
        }}
      >
        <div style={{ display: "grid", gap: "var(--space-2)" }}>
          <h1
            id="shell-empty-heading"
            style={{
              margin: 0,
              fontSize: "clamp(var(--text-2xl), 8vw, var(--text-4xl))",
              lineHeight: "var(--leading-tight)",
              letterSpacing: "var(--tracking-tight)",
            }}
          >
            {strings.heroHeading}
          </h1>
          <p
            style={{
              margin: 0,
              color: "var(--text-secondary)",
              fontSize: "var(--text-md)",
            }}
          >
            {strings.heroSubheading}
          </p>
        </div>

        <div style={{ display: "grid", gap: "var(--space-3)" }}>
          <Input
            icon="Search"
            size="lg"
            placeholder={strings.citySearchPlaceholder}
            aria-label={strings.citySearchPlaceholder}
            disabled
            readOnly
          />
          <p
            style={{
              margin: 0,
              color: "var(--text-muted)",
              fontSize: "var(--text-sm)",
            }}
          >
            {strings.citySearchComingSoon}
          </p>
        </div>
      </div>
    </section>
  );
}
