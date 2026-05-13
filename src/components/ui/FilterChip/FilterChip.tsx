import { ButtonHTMLAttributes } from "react";

export interface FilterChipProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  /** 필터 레이블 텍스트 (항상 대문자로 표시됨) */
  label: string;
  /** 선택(활성화) 상태 */
  isActive?: boolean;
}

export function FilterChip({
  label,
  isActive = false,
  disabled = false,
  className,
  style,
  ...props
}: FilterChipProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      data-active={isActive || undefined}
      className={["filter-chip", className].filter(Boolean).join(" ")}
      style={style}
      {...props}
    >
      <style>{filterChipStyles}</style>
      {label}
    </button>
  );
}

const filterChipStyles = `
  .filter-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--spacing-xxs) var(--spacing-xs);
    border-radius: var(--radius-md);
    border: none;
    cursor: pointer;
    font-family: var(--font-family);
    font-size: var(--type-b5-size);
    line-height: var(--type-b5-line-height);
    font-weight: var(--type-b5-weight);
    text-transform: uppercase;
    white-space: nowrap;
    background-color: transparent;
    color: var(--color-text-secondary);
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  .filter-chip:not(:disabled):hover {
    background-color: var(--color-background-white);
    color: var(--color-background-active);
  }

  .filter-chip[data-active]:not(:disabled) {
    background-color: var(--color-background-primary-btn);
    color: var(--color-text-inverse);
  }

  .filter-chip[data-active]:not(:disabled):hover {
    background-color: var(--color-background-primary-btn);
    color: var(--color-text-inverse);
  }

  .filter-chip:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;
