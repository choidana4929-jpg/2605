import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RecommendItem } from "./RecommendItem";

const baseProps = {
  imageSrc: "https://example.com/image.png",
  imageAlt: "Game thumbnail",
  name: "Game name",
};

describe("RecommendItem", () => {
  it("renders the game name", () => {
    render(<RecommendItem {...baseProps} />);
    expect(screen.getByText("Game name")).toBeInTheDocument();
  });

  it("renders the thumbnail image with alt text", () => {
    render(<RecommendItem {...baseProps} />);
    expect(screen.getByAltText("Game thumbnail")).toBeInTheDocument();
  });

  it("renders the pick badge by default", () => {
    render(<RecommendItem {...baseProps} />);
    expect(screen.getByText("Pick")).toBeInTheDocument();
  });

  it("renders different badge types", () => {
    render(<RecommendItem {...baseProps} badge="recommend" />);
    expect(screen.getByText("추천")).toBeInTheDocument();
  });

  it("does not render badge when set to null", () => {
    render(<RecommendItem {...baseProps} badge={null} />);
    expect(screen.queryByText("Pick")).not.toBeInTheDocument();
  });

  it("renders as a button when onClick is provided", () => {
    const handleClick = vi.fn();
    render(<RecommendItem {...baseProps} onClick={handleClick} />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders as a div when onClick is not provided", () => {
    render(<RecommendItem {...baseProps} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("applies a custom className", () => {
    const { container } = render(
      <RecommendItem {...baseProps} className="custom" />,
    );
    expect(container.firstChild).toHaveClass("custom");
    expect(container.firstChild).toHaveClass("recommend-item");
  });
});
