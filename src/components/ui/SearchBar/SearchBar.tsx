import { InputHTMLAttributes } from "react";
import { Icon } from "../Icon";

export interface SearchBarProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  /** 입력창 너비 (px). 기본 300 */
  width?: number;
  /** 입력창 placeholder. 기본 "게임명 검색" */
  placeholder?: string;
  /** 검색 아이콘 클릭 핸들러 */
  onSearch?: (value: string) => void;
}

export function SearchBar({
  width = 300,
  placeholder = "게임명 검색",
  onSearch,
  value,
  className,
  ...rest
}: SearchBarProps) {
  const handleClick = () => {
    if (onSearch && typeof value === "string") {
      onSearch(value);
    }
  };

  return (
    <div
      className={["search-bar", className].filter(Boolean).join(" ")}
      style={{ width }}
      data-name="searchBar"
    >
      <style>{searchBarStyles}</style>
      <input
        type="search"
        className="search-bar__input"
        placeholder={placeholder}
        value={value}
        {...rest}
      />
      <button
        type="button"
        className="search-bar__button"
        onClick={handleClick}
        aria-label="검색"
      >
        <Icon name="search" size={20} />
      </button>
    </div>
  );
}

const searchBarStyles = `
  .search-bar {
    display: inline-flex;
    align-items: center;
    gap: var(--spacing-xs);
    padding: var(--spacing-xs) var(--spacing-sm);
    background-color: var(--color-background-white);
    border-bottom: 1px solid var(--color-border-secondary);
    box-sizing: border-box;
    font-family: var(--font-family);
  }

  .search-bar:focus-within {
    border-bottom-color: var(--color-border-primary);
  }

  .search-bar__input {
    flex: 1 0 0;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    padding: 0;
    color: var(--color-text-primary);
    font-family: var(--font-family);
    font-size: var(--type-b2-size);
    line-height: var(--type-b2-line-height);
    font-weight: var(--type-b2-weight);
  }

  .search-bar__input::placeholder {
    color: var(--color-text-grey);
  }

  .search-bar__input::-webkit-search-cancel-button {
    display: none;
  }

  .search-bar__button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    background: transparent;
    border: none;
    color: var(--color-icon-grey);
    cursor: pointer;
    flex-shrink: 0;
  }
`;
