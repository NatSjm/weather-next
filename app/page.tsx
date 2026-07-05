import type { CSSProperties } from "react";

import { Card } from "@/components/ds";
import { EmptyState } from "@/components/shell";
import { uk } from "@/lib/i18n/uk";

interface HomeProps {
  searchParams?: {
    lat?: string | string[];
  };
}

const gridVars: CSSProperties = {
  ["--shell-cols-mobile" as string]: "minmax(0, 1fr)",
  ["--shell-cols-tablet" as string]: "minmax(0, 1.35fr) minmax(0, 1fr)",
  ["--shell-cols-desktop" as string]: "minmax(0, 1.45fr) minmax(0, 1fr) minmax(0, 0.9fr)",
};

export default function Home({ searchParams }: HomeProps) {
  const lat = searchParams?.lat;
  const hasLocation = typeof lat === "string" && lat.trim().length > 0;

  if (!hasLocation) {
    return <EmptyState strings={uk} />;
  }

  return (
    <div
      style={{
        maxWidth: "var(--content-max)",
        margin: "0 auto",
        padding: "var(--space-6) var(--gutter) var(--space-8)",
        display: "grid",
        gap: "var(--space-5)",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: "var(--text-lg)",
          color: "var(--text-secondary)",
          fontWeight: "var(--weight-semibold)",
        }}
      >
        {uk.regionsTitle}
      </h1>

      <section
        aria-label={uk.regionsTitle}
        className="grid grid-cols-[var(--shell-cols-mobile)] gap-5 md:grid-cols-[var(--shell-cols-tablet)] xl:grid-cols-[var(--shell-cols-desktop)]"
        style={gridVars}
      >
        <Card>
          <ShellRegion title={uk.regionPrimaryLabel} />
        </Card>
        <Card>
          <ShellRegion title={uk.regionSecondaryLabel} />
        </Card>
        <Card>
          <ShellRegion title={uk.regionTertiaryLabel} />
        </Card>
      </section>
    </div>
  );
}

function ShellRegion({ title }: { title: string }) {
  return (
    <div style={{ display: "grid", gap: "var(--space-3)", minHeight: "200px", alignContent: "start" }}>
      <h2
        style={{
          margin: 0,
          color: "var(--text)",
          fontSize: "var(--text-md)",
          fontWeight: "var(--weight-semibold)",
        }}
      >
        {title}
      </h2>
      <p
        style={{
          margin: 0,
          color: "var(--text-muted)",
          fontSize: "var(--text-sm)",
        }}
      >
        {uk.regionPendingLabel}
      </p>
    </div>
  );
}
