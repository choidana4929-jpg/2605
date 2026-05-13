import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CardItem } from "./CardItem";

const baseProps = {
  name: "game name",
  category: "game category",
  imageSrc: "https://example.com/image.png",
  imageAlt: "Game thumbnail",
};

describe("CardItem", () => {
  it("renders the game name and category", () => {
    render(<CardItem {...baseProps} />);
    expect(screen.getByText("game name")).toBeInTheDocument();
    expect(screen.getByText("game category")).toBeInTheDocument();
  });

  it("renders the thumbnail image with alt text", () => {
    render(<CardItem {...baseProps} />);
    expect(screen.getByAltText("Game thumbnail")).toBeInTheDocument();
  });

  it("renders the update badge by default", () => {
    render(<CardItem {...baseProps} />);
    expect(screen.getByText("업뎃")).toBeInTheDocument();
  });

  it("hides the update badge when showUpdateBadge is false", () => {
    render(<CardItem {...baseProps} showUpdateBadge={false} />);
    expect(screen.queryByText("업뎃")).not.toBeInTheDocument();
  });

  it("renders desktop and mobile icons by default", () => {
    render(<CardItem {...baseProps} />);
    expect(screen.getByLabelText("desktop")).toBeInTheDocument();
    expect(screen.getByLabelText("mobile")).toBeInTheDocument();
  });

  it("renders only requested platform icons", () => {
    render(<CardItem {...baseProps} platforms={["desktop"]} />);
    expect(screen.getByLabelText("desktop")).toBeInTheDocument();
    expect(screen.queryByLabelText("mobile")).not.toBeInTheDocument();
  });

  it("applies the horizontal layout modifier class", () => {
    const { container } = render(
      <CardItem {...baseProps} layout="horizontal" />,
    );
    expect(container.firstChild).toHaveClass("card-item--horizontal");
  });

  it("applies the hover state modifier class", () => {
    const { container } = render(<CardItem {...baseProps} state="hover" />);
    expect(container.firstChild).toHaveClass("card-item--hover");
  });

  it("renders as a button when onClick is provided", () => {
    const handleClick = vi.fn();
    render(<CardItem {...baseProps} onClick={handleClick} />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders as a div when onClick is not provided", () => {
    render(<CardItem {...baseProps} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("applies a custom className", () => {
    const { container } = render(
      <CardItem {...baseProps} className="custom" />,
    );
    expect(container.firstChild).toHaveClass("custom");
    expect(container.firstChild).toHaveClass("card-item");
  });
});
