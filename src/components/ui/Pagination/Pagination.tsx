import { ButtonHTMLAttributes } from "react";

export interface PaginationProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  /** 게임 이름 (작은 텍스트, 위쪽 줄) */
  gameName: string;
  /** 이벤트 이름 (큰 텍스트, 아래쪽 줄) */
  eventName: string;
  /** 현재 활성화된 페이지인지 여부 */
  isActive?: boolean;
}

export function Pagination({
  gameName,
  eventName,
  isActive = false,
  disabled = false,
  className,
  style,
  ...props
}: PaginationProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      data-active={isActive || undefined}
      className={["pagination", className].filter(Boolean).join(" ")}
      style={style}
      {...props}
    >
      <style>{paginationStyles}</style>
      <span className="pagination__game-name">{gameName}</span>
      <span className="pagination__event-name">{eventName}</span>
    </button>
  );
}

const paginationStyles = `
  .pagination {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-sm);
    width: 255px;
    height: 80px;
    padding: var(--spacing-md);
    border: none;
    border-radius: var(--radius-none);
    background-color: var(--color-background-pagenation);
    color: var(--color-text-inverse);
    font-family: var(--font-family);
    text-align: left;
    cursor: pointer;
    overflow: hidden;
    transition: background-color 0.15s ease;
  }

  .pagination[data-active]:not(:disabled) {
    background-color: var(--color-background-active);
  }

  .pagination:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .pagination__game-name {
    font-size: var(--type-b4-size);
    line-height: var(--type-b4-line-height);
    font-weight: var(--type-b4-weight);
    white-space: nowrap;
  }

  .pagination__event-name {
    display: block;
    width: 100%;
    font-size: var(--type-s1-size);
    line-height: var(--type-s1-line-height);
    font-weight: var(--type-s1-weight);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;
