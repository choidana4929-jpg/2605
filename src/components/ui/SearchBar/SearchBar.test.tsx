import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  it("renders with default placeholder", () => {
    render(<SearchBar />);
    expect(screen.getByPlaceholderText("게임명 검색")).toBeInTheDocument();
  });

  it("accepts custom placeholder", () => {
    render(<SearchBar placeholder="검색어 입력" />);
    expect(screen.getByPlaceholderText("검색어 입력")).toBeInTheDocument();
  });

  it("calls onSearch with current value when icon clicked", () => {
    const handleSearch = vi.fn();
    render(
      <SearchBar value="hello" onChange={() => {}} onSearch={handleSearch} />,
    );
    fireEvent.click(screen.getByLabelText("검색"));
    expect(handleSearch).toHaveBeenCalledWith("hello");
  });

  it("respects width prop", () => {
    const { container } = render(<SearchBar width={500} />);
    const wrapper = container.querySelector(".search-bar") as HTMLElement;
    expect(wrapper.style.width).toBe("500px");
  });
});
