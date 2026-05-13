import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./Badge";

describe("Badge", () => {
  it('renders "Pick" text for pick type', () => {
    render(<Badge type="pick" />);
    expect(screen.getByText("Pick")).toBeInTheDocument();
  });

  it('renders "추천" text for recommend type', () => {
    render(<Badge type="recommend" />);
    expect(screen.getByText("추천")).toBeInTheDocument();
  });

  it('renders "업뎃" text for update type', () => {
    render(<Badge type="update" />);
    expect(screen.getByText("업뎃")).toBeInTheDocument();
  });

  it("applies pick background color token", () => {
    render(<Badge type="pick" />);
    const badge = screen.getByText("Pick");
    expect(badge).toHaveStyle({
      backgroundColor: "var(--color-background-pick)",
    });
  });

  it("applies recommend background color token", () => {
    render(<Badge type="recommend" />);
    const badge = screen.getByText("추천");
    expect(badge).toHaveStyle({
      backgroundColor: "var(--color-background-recommend)",
    });
  });

  it("applies update background color token", () => {
    render(<Badge type="update" />);
    const badge = screen.getByText("업뎃");
    expect(badge).toHaveStyle({
      backgroundColor: "var(--color-background-update)",
    });
  });

  it("applies custom className", () => {
    render(<Badge type="pick" className="custom-class" />);
    expect(screen.getByText("Pick")).toHaveClass("custom-class");
  });
});
