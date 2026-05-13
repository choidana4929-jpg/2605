import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Tokens/Spacing",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj;

// ─── Spacing bar row ──────────────────────────────────
function SpacingRow({
  cssVar,
  value,
  name,
}: {
  cssVar: string;
  value: string;
  name: string;
}) {
  const px = parseInt(value);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "8px 0",
        borderBottom: "1px solid #f5f5f5",
      }}
    >
      <p
        style={{
          fontFamily: "monospace",
          fontSize: 12,
          color: "#555",
          margin: 0,
          width: 200,
          flexShrink: 0,
        }}
      >
        {cssVar}
      </p>
      <p
        style={{
          fontFamily: "monospace",
          fontSize: 12,
          color: "#aaa",
          margin: 0,
          width: 36,
          flexShrink: 0,
          textAlign: "right",
        }}
      >
        {value}
      </p>
      <div
        style={{
          height: 20,
          width: px === 0 ? 2 : px * 2,
          background: px === 0 ? "#ddd" : "var(--color-primary-500)",
          borderRadius: 2,
          flexShrink: 0,
        }}
      />
      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 11,
          color: "#bbb",
          margin: 0,
        }}
      >
        {name}
      </p>
    </div>
  );
}

// ─── Radius chip ──────────────────────────────────────
function RadiusChip({ cssVar, value }: { cssVar: string; value: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          width: 80,
          height: 80,
          background: "var(--color-primary-100)",
          border: "2px solid var(--color-primary-500)",
          borderRadius: `var(${cssVar})`,
          marginBottom: 8,
        }}
      />
      <p
        style={{
          fontFamily: "monospace",
          fontSize: 10,
          color: "#555",
          margin: 0,
        }}
      >
        {cssVar.replace("--radius-", "")}
      </p>
      <p
        style={{
          fontFamily: "monospace",
          fontSize: 10,
          color: "#aaa",
          margin: "2px 0 0",
        }}
      >
        {value}
      </p>
    </div>
  );
}

// ─── Shadow chip ──────────────────────────────────────
function ShadowChip({ cssVar, desc }: { cssVar: string; desc: string }) {
  return (
    <div
      style={{
        padding: 24,
        background: "#fff",
        borderRadius: 12,
        boxShadow: `var(${cssVar})`,
        border: "1px solid #f5f5f5",
      }}
    >
      <p
        style={{
          fontFamily: "monospace",
          fontSize: 12,
          fontWeight: 700,
          color: "#1a1a1a",
          margin: 0,
        }}
      >
        {cssVar}
      </p>
      <p
        style={{
          fontFamily: "monospace",
          fontSize: 11,
          color: "#888",
          margin: "4px 0 0",
        }}
      >
        {desc}
      </p>
    </div>
  );
}

// ─── Stories ──────────────────────────────────────────
export const SpacingScale: Story = {
  name: "Spacing — 간격",
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: "#333",
          margin: "0 0 8px",
        }}
      >
        Spacing
      </p>
      <SpacingRow cssVar="--spacing-none" value="0px" name="spacing-none" />
      <SpacingRow cssVar="--spacing-3xs" value="2px" name="spacing-3xs" />
      <SpacingRow cssVar="--spacing-xxs" value="4px" name="spacing-xxs" />
      <SpacingRow cssVar="--spacing-xs" value="8px" name="spacing-xs" />
      <SpacingRow cssVar="--spacing-sm" value="12px" name="spacing-sm" />
      <SpacingRow cssVar="--spacing-md" value="16px" name="spacing-md" />
      <SpacingRow cssVar="--spacing-lg" value="20px" name="spacing-lg" />
      <SpacingRow cssVar="--spacing-xl" value="24px" name="spacing-xl" />
      <SpacingRow cssVar="--spacing-2xl" value="32px" name="spacing-2xl" />
      <SpacingRow cssVar="--spacing-3xl" value="40px" name="spacing-3xl" />
    </div>
  ),
};

export const RadiusScale: Story = {
  name: "Radius — 모서리",
  render: () => (
    <div>
      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: "#333",
          margin: "0 0 16px",
        }}
      >
        Radius
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        <RadiusChip cssVar="--radius-none" value="0px" />
        <RadiusChip cssVar="--radius-xxs" value="2px" />
        <RadiusChip cssVar="--radius-xs" value="4px" />
        <RadiusChip cssVar="--radius-sm" value="8px" />
        <RadiusChip cssVar="--radius-md" value="12px" />
        <RadiusChip cssVar="--radius-lg" value="16px" />
        <RadiusChip cssVar="--radius-xl" value="24px" />
      </div>
    </div>
  ),
};

export const Shadows: Story = {
  name: "Shadow — 그림자",
  render: () => (
    <div style={{ background: "#f9f9f9", padding: 32, borderRadius: 8 }}>
      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: "#333",
          margin: "0 0 24px",
        }}
      >
        Shadow
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        <ShadowChip cssVar="--shadow-sm" desc="0px 0px 12px · Black 10%" />
        <ShadowChip cssVar="--shadow-lg" desc="0px 8px 24px · Black 10%" />
      </div>
    </div>
  ),
};
