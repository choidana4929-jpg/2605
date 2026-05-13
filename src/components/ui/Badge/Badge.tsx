export interface BadgeProps {
  type: "pick" | "recommend" | "update";
  className?: string;
}

const labels: Record<BadgeProps["type"], string> = {
  pick: "Pick",
  recommend: "추천",
  update: "업뎃",
};

const backgroundColors: Record<BadgeProps["type"], string> = {
  pick: "var(--color-background-pick)",
  recommend: "var(--color-background-recommend)",
  update: "var(--color-background-update)",
};

export function Badge({ type, className }: BadgeProps) {
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "var(--spacing-2xl)",
        height: "var(--line-height-16)",
        paddingLeft: "var(--spacing-xs)",
        paddingRight: "var(--spacing-xs)",
        borderRadius: "var(--radius-xl)",
        backgroundColor: backgroundColors[type],
        color: "var(--color-text-inverse)",
        fontFamily: "var(--font-family)",
        fontSize: "var(--type-c2-size)",
        lineHeight: "var(--type-c2-line-height)",
        fontWeight: "var(--type-c2-weight)",
        letterSpacing: "var(--type-c2-letter-spacing)",
        whiteSpace: "nowrap",
      }}
    >
      {labels[type]}
    </span>
  );
}
