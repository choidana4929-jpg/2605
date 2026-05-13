import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Tokens/Typography",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj;

// ─── Type row ─────────────────────────────────────────
interface TypeRowProps {
  label: string;
  sizeVar: string;
  weightVar: string;
  lineHeightVar: string;
  letterSpacing?: string;
  sample?: string;
}

function TypeRow({
  label,
  sizeVar,
  weightVar,
  lineHeightVar,
  letterSpacing,
  sample = "넥슨 디자인시스템 Aa 0123",
}: TypeRowProps) {
  return (
    <div style={{ padding: "14px 0", borderBottom: "1px solid #f0f0f0" }}>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 16,
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 11,
            color: "#888",
            flexShrink: 0,
            width: 120,
          }}
        >
          {label}
        </span>
        <span style={{ fontFamily: "monospace", fontSize: 10, color: "#bbb" }}>
          {sizeVar.replace("--font-size-", "")}px /{" "}
          {lineHeightVar.replace("--line-height-", "")}px ·{" "}
          {weightVar === "--font-weight-bold" ? "700" : "400"}
          {letterSpacing ? ` · ls ${letterSpacing}` : ""}
        </span>
      </div>
      <div
        style={{
          fontFamily: "var(--font-family)",
          fontSize: `var(${sizeVar})`,
          fontWeight: `var(${weightVar})` as React.CSSProperties["fontWeight"],
          lineHeight: `var(${lineHeightVar})`,
          letterSpacing: letterSpacing ?? undefined,
          color: "var(--color-text-primary)",
        }}
      >
        {sample}
      </div>
    </div>
  );
}

// ─── Font primitive row ───────────────────────────────
function PrimRow({
  label,
  cssVar,
  value,
}: {
  label: string;
  cssVar: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        padding: "6px 0",
        borderBottom: "1px solid #f5f5f5",
      }}
    >
      <span
        style={{
          fontFamily: "monospace",
          fontSize: 11,
          color: "#555",
          width: 180,
          flexShrink: 0,
        }}
      >
        {cssVar}
      </span>
      <span
        style={{
          fontFamily: "monospace",
          fontSize: 11,
          color: "#aaa",
          width: 60,
        }}
      >
        {value}
      </span>
      <span style={{ fontFamily: "sans-serif", fontSize: 11, color: "#888" }}>
        {label}
      </span>
    </div>
  );
}

// ─── Stories ──────────────────────────────────────────
export const TypeScale: Story = {
  name: "Type Scale — 크기 샘플",
  render: () => (
    <div style={{ maxWidth: 640 }}>
      <TypeRow
        label="H1Headline"
        sizeVar="--font-size-28"
        weightVar="--font-weight-bold"
        lineHeightVar="--line-height-32"
        sample="제목 H1 — Nexon Design System"
      />
      <TypeRow
        label="H2Headline"
        sizeVar="--font-size-24"
        weightVar="--font-weight-bold"
        lineHeightVar="--line-height-28"
        sample="제목 H2 — Nexon Design System"
      />
      <TypeRow
        label="S1Subtitle"
        sizeVar="--font-size-18"
        weightVar="--font-weight-bold"
        lineHeightVar="--line-height-20"
        sample="소제목 S1 — Nexon Design System"
      />
      <TypeRow
        label="S2Subtitle"
        sizeVar="--font-size-16"
        weightVar="--font-weight-bold"
        lineHeightVar="--line-height-20"
        sample="소제목 S2 — Nexon Design System"
      />
      <TypeRow
        label="B1Body"
        sizeVar="--font-size-15"
        weightVar="--font-weight-bold"
        lineHeightVar="--line-height-18"
      />
      <TypeRow
        label="B2Body"
        sizeVar="--font-size-14"
        weightVar="--font-weight-regular"
        lineHeightVar="--line-height-16"
      />
      <TypeRow
        label="B3Body"
        sizeVar="--font-size-14"
        weightVar="--font-weight-bold"
        lineHeightVar="--line-height-16"
      />
      <TypeRow
        label="B4Body"
        sizeVar="--font-size-13"
        weightVar="--font-weight-bold"
        lineHeightVar="--line-height-16"
      />
      <TypeRow
        label="B5Body"
        sizeVar="--font-size-12"
        weightVar="--font-weight-regular"
        lineHeightVar="--line-height-14"
      />
      <TypeRow
        label="C1Caption"
        sizeVar="--font-size-11"
        weightVar="--font-weight-regular"
        lineHeightVar="--line-height-16"
        letterSpacing="-0.3px"
      />
      <TypeRow
        label="C2Caption"
        sizeVar="--font-size-10"
        weightVar="--font-weight-regular"
        lineHeightVar="--line-height-16"
        letterSpacing="-0.3px"
      />
    </div>
  ),
};

export const Primitives: Story = {
  name: "Primitives — 기본 값",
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
        Font Size
      </p>
      <PrimRow cssVar="--font-size-10" value="10px" label="C2Caption" />
      <PrimRow cssVar="--font-size-11" value="11px" label="C1Caption" />
      <PrimRow cssVar="--font-size-12" value="12px" label="B5Body" />
      <PrimRow cssVar="--font-size-13" value="13px" label="B4Body" />
      <PrimRow cssVar="--font-size-14" value="14px" label="B2Body, B3Body" />
      <PrimRow cssVar="--font-size-15" value="15px" label="B1Body" />
      <PrimRow cssVar="--font-size-16" value="16px" label="S2Subtitle" />
      <PrimRow cssVar="--font-size-18" value="18px" label="S1Subtitle" />
      <PrimRow cssVar="--font-size-24" value="24px" label="H2Headline" />
      <PrimRow cssVar="--font-size-28" value="28px" label="H1Headline" />

      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: "#333",
          margin: "24px 0 8px",
        }}
      >
        Font Weight
      </p>
      <PrimRow cssVar="--font-weight-regular" value="400" label="Regular" />
      <PrimRow cssVar="--font-weight-bold" value="700" label="Bold" />

      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: "#333",
          margin: "24px 0 8px",
        }}
      >
        Line Height
      </p>
      <PrimRow cssVar="--line-height-14" value="14px" label="B5Body" />
      <PrimRow cssVar="--line-height-16" value="16px" label="B2–B4, C1, C2" />
      <PrimRow cssVar="--line-height-18" value="18px" label="B1Body" />
      <PrimRow cssVar="--line-height-20" value="20px" label="S1, S2 Subtitle" />
      <PrimRow cssVar="--line-height-28" value="28px" label="H2Headline" />
      <PrimRow cssVar="--line-height-32" value="32px" label="H1Headline" />

      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: "#333",
          margin: "24px 0 8px",
        }}
      >
        Font Family
      </p>
      <PrimRow cssVar="--font-family" value="Pretendard" label="전체 공통" />
    </div>
  ),
};
