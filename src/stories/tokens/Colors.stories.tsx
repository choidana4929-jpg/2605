import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Tokens/Colors",
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj;

// ─── Primitive chip ───────────────────────────────────
function Chip({ cssVar, hex }: { cssVar: string; hex: string }) {
  return (
    <div style={{ width: 76, textAlign: "center" }}>
      {/* checkerboard shows through transparent colors */}
      <div
        style={{
          width: 76,
          height: 76,
          borderRadius: 8,
          marginBottom: 6,
          border: "1px solid rgba(0,0,0,0.08)",
          overflow: "hidden",
          position: "relative",
          background:
            "repeating-conic-gradient(#e5e5e5 0% 25%, #fff 0% 50%) 0 0 / 14px 14px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `var(${cssVar})`,
          }}
        />
      </div>
      <p
        style={{
          fontFamily: "monospace",
          fontSize: 9,
          color: "#555",
          margin: 0,
          lineHeight: 1.4,
          wordBreak: "break-all",
        }}
      >
        {cssVar.replace("--color-", "")}
      </p>
      <p
        style={{
          fontFamily: "monospace",
          fontSize: 9,
          color: "#aaa",
          margin: "2px 0 0",
        }}
      >
        {hex}
      </p>
    </div>
  );
}

function Scale({
  title,
  items,
}: {
  title: string;
  items: { cssVar: string; hex: string }[];
}) {
  return (
    <section style={{ marginBottom: 40 }}>
      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: "#333",
          margin: "0 0 10px",
        }}
      >
        {title}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {items.map((i) => (
          <Chip key={i.cssVar} {...i} />
        ))}
      </div>
    </section>
  );
}

// ─── Semantic row ─────────────────────────────────────
function SemanticRow({
  cssVar,
  primitive,
  hex,
}: {
  cssVar: string;
  primitive: string;
  hex: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "8px 0",
        borderBottom: "1px solid #f5f5f5",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          flexShrink: 0,
          borderRadius: 6,
          border: "1px solid rgba(0,0,0,0.08)",
          overflow: "hidden",
          position: "relative",
          background:
            "repeating-conic-gradient(#e5e5e5 0% 25%, #fff 0% 50%) 0 0 / 10px 10px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `var(${cssVar})`,
          }}
        />
      </div>
      <div>
        <p
          style={{
            fontFamily: "monospace",
            fontSize: 12,
            fontWeight: 600,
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
            margin: "2px 0 0",
          }}
        >
          → {primitive} · {hex}
        </p>
      </div>
    </div>
  );
}

function SemanticGroup({
  title,
  items,
}: {
  title: string;
  items: { cssVar: string; primitive: string; hex: string }[];
}) {
  return (
    <section style={{ marginBottom: 32 }}>
      <p
        style={{
          fontFamily: "sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: "#333",
          margin: "0 0 4px",
        }}
      >
        {title}
      </p>
      {items.map((i) => (
        <SemanticRow key={i.cssVar} {...i} />
      ))}
    </section>
  );
}

// ─── Stories ──────────────────────────────────────────
export const Primitive: Story = {
  name: "Primitive — 팔레트",
  render: () => (
    <div>
      <Scale
        title="Primary"
        items={[
          { cssVar: "--color-primary-50", hex: "#e6f1ff" },
          { cssVar: "--color-primary-100", hex: "#b1d5ff" },
          { cssVar: "--color-primary-200", hex: "#8bc0ff" },
          { cssVar: "--color-primary-300", hex: "#55a4ff" },
          { cssVar: "--color-primary-400", hex: "#3592ff" },
          { cssVar: "--color-primary-500", hex: "#0277ff" },
          { cssVar: "--color-primary-600", hex: "#026ce8" },
          { cssVar: "--color-primary-700", hex: "#0154b5" },
          { cssVar: "--color-primary-800", hex: "#01418c" },
          { cssVar: "--color-primary-900", hex: "#01326b" },
        ]}
      />
      <Scale
        title="Yellow"
        items={[
          { cssVar: "--color-yellow-50", hex: "#fdf2e9" },
          { cssVar: "--color-yellow-100", hex: "#f9d6bc" },
          { cssVar: "--color-yellow-200", hex: "#f7c29c" },
          { cssVar: "--color-yellow-300", hex: "#f3a66e" },
          { cssVar: "--color-yellow-400", hex: "#f19552" },
          { cssVar: "--color-yellow-500", hex: "#ed7a27" },
          { cssVar: "--color-yellow-600", hex: "#d86f23" },
          { cssVar: "--color-yellow-700", hex: "#a8571c" },
          { cssVar: "--color-yellow-800", hex: "#824315" },
          { cssVar: "--color-yellow-900", hex: "#643310" },
        ]}
      />
      <Scale
        title="Blue (Teal)"
        items={[
          { cssVar: "--color-blue-50", hex: "#e6fbfb" },
          { cssVar: "--color-blue-100", hex: "#b0f4f1" },
          { cssVar: "--color-blue-200", hex: "#8aeeeb" },
          { cssVar: "--color-blue-300", hex: "#54e7e2" },
          { cssVar: "--color-blue-400", hex: "#33e2dc" },
          { cssVar: "--color-blue-500", hex: "#00dbd3" },
          { cssVar: "--color-blue-600", hex: "#00c7c0" },
          { cssVar: "--color-blue-700", hex: "#009b96" },
          { cssVar: "--color-blue-800", hex: "#007874" },
          { cssVar: "--color-blue-900", hex: "#005c59" },
        ]}
      />
      <Scale
        title="Green"
        items={[
          { cssVar: "--color-green-50", hex: "#eafbf2" },
          { cssVar: "--color-green-100", hex: "#bef3d6" },
          { cssVar: "--color-green-200", hex: "#9eedc3" },
          { cssVar: "--color-green-300", hex: "#72e4a7" },
          { cssVar: "--color-green-400", hex: "#56df96" },
          { cssVar: "--color-green-500", hex: "#2cd77c" },
          { cssVar: "--color-green-600", hex: "#28c471" },
          { cssVar: "--color-green-700", hex: "#1f9958" },
          { cssVar: "--color-green-800", hex: "#187644" },
          { cssVar: "--color-green-900", hex: "#125a34" },
        ]}
      />
      <Scale
        title="Grey"
        items={[
          { cssVar: "--color-grey-50", hex: "#f9f9f9" },
          { cssVar: "--color-grey-100", hex: "#f2f2f2" },
          { cssVar: "--color-grey-200", hex: "#dddddd" },
          { cssVar: "--color-grey-300", hex: "#bbbbbb" },
          { cssVar: "--color-grey-400", hex: "#999999" },
          { cssVar: "--color-grey-500", hex: "#888888" },
          { cssVar: "--color-grey-600", hex: "#666666" },
          { cssVar: "--color-grey-700", hex: "#505050" },
          { cssVar: "--color-grey-800", hex: "#333333" },
          { cssVar: "--color-grey-900", hex: "#1a1a1a" },
        ]}
      />
      <Scale
        title="White (opacity)"
        items={[
          { cssVar: "--color-white-100", hex: "#ffffff" },
          { cssVar: "--color-white-90", hex: "#ffffffe5" },
          { cssVar: "--color-white-80", hex: "#ffffffcc" },
          { cssVar: "--color-white-70", hex: "#ffffffb2" },
          { cssVar: "--color-white-60", hex: "#ffffff99" },
          { cssVar: "--color-white-50", hex: "#ffffff80" },
          { cssVar: "--color-white-40", hex: "#ffffff66" },
          { cssVar: "--color-white-30", hex: "#ffffff4d" },
          { cssVar: "--color-white-20", hex: "#ffffff33" },
          { cssVar: "--color-white-10", hex: "#ffffff1a" },
        ]}
      />
      <Scale
        title="Black (opacity)"
        items={[
          { cssVar: "--color-black-100", hex: "#000000" },
          { cssVar: "--color-black-90", hex: "#000000e5" },
          { cssVar: "--color-black-80", hex: "#000000cc" },
          { cssVar: "--color-black-70", hex: "#000000b2" },
          { cssVar: "--color-black-60", hex: "#00000099" },
          { cssVar: "--color-black-50", hex: "#00000080" },
          { cssVar: "--color-black-40", hex: "#00000066" },
          { cssVar: "--color-black-30", hex: "#0000004d" },
          { cssVar: "--color-black-20", hex: "#00000033" },
          { cssVar: "--color-black-10", hex: "#0000001a" },
        ]}
      />
    </div>
  ),
};

export const Semantic: Story = {
  name: "Semantic — 용도별 매핑",
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <SemanticGroup
        title="Text"
        items={[
          {
            cssVar: "--color-text-primary",
            primitive: "--color-grey-900",
            hex: "#1a1a1a",
          },
          {
            cssVar: "--color-text-secondary",
            primitive: "--color-grey-600",
            hex: "#666666",
          },
          {
            cssVar: "--color-text-grey",
            primitive: "--color-grey-400",
            hex: "#999999",
          },
          {
            cssVar: "--color-text-inverse",
            primitive: "--color-white-100",
            hex: "#ffffff",
          },
          {
            cssVar: "--color-text-recommend",
            primitive: "--color-blue-500",
            hex: "#00dbd3",
          },
          {
            cssVar: "--color-text-footer-link",
            primitive: "--color-white-60",
            hex: "#ffffff99",
          },
          {
            cssVar: "--color-text-footer-caption",
            primitive: "--color-white-50",
            hex: "#ffffff80",
          },
        ]}
      />
      <SemanticGroup
        title="Background"
        items={[
          {
            cssVar: "--color-background-white",
            primitive: "--color-white-100",
            hex: "#ffffff",
          },
          {
            cssVar: "--color-background-grey",
            primitive: "--color-grey-50",
            hex: "#f9f9f9",
          },
          {
            cssVar: "--color-background-active",
            primitive: "--color-primary-500",
            hex: "#0277ff",
          },
          {
            cssVar: "--color-background-pressed",
            primitive: "--color-primary-700",
            hex: "#0154b5",
          },
          {
            cssVar: "--color-background-recommend",
            primitive: "--color-blue-500",
            hex: "#00dbd3",
          },
          {
            cssVar: "--color-background-pick",
            primitive: "--color-yellow-500",
            hex: "#ed7a27",
          },
          {
            cssVar: "--color-background-update",
            primitive: "--color-green-500",
            hex: "#2cd77c",
          },
          {
            cssVar: "--color-background-primary-btn",
            primitive: "--color-grey-900",
            hex: "#1a1a1a",
          },
          {
            cssVar: "--color-background-secondary-btn",
            primitive: "--color-grey-700",
            hex: "#505050",
          },
          {
            cssVar: "--color-background-footer",
            primitive: "--color-grey-800",
            hex: "#333333",
          },
          {
            cssVar: "--color-background-divider",
            primitive: "--color-white-20",
            hex: "#ffffff33",
          },
          {
            cssVar: "--color-background-pagenation",
            primitive: "--color-white-10",
            hex: "#ffffff1a",
          },
        ]}
      />
      <SemanticGroup
        title="Border"
        items={[
          {
            cssVar: "--color-border-primary",
            primitive: "--color-grey-900",
            hex: "#1a1a1a",
          },
          {
            cssVar: "--color-border-secondary",
            primitive: "--color-grey-300",
            hex: "#bbbbbb",
          },
          {
            cssVar: "--color-border-focus",
            primitive: "--color-primary-600",
            hex: "#026ce8",
          },
        ]}
      />
      <SemanticGroup
        title="Icon"
        items={[
          {
            cssVar: "--color-icon-grey",
            primitive: "--color-grey-800",
            hex: "#333333",
          },
          {
            cssVar: "--color-icon-light-grey",
            primitive: "--color-grey-300",
            hex: "#bbbbbb",
          },
        ]}
      />
    </div>
  ),
};
