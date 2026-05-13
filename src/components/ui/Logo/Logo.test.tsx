import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "./Logo";

describe("Logo", () => {
  it("renders NEXON logo image", () => {
    render(<Logo />);
    const img = screen.getByRole("img", { name: "NEXON" });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/logo-nexon.png");
  });

  it("applies custom width and height", () => {
    render(<Logo width={200} height={48} />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("width", "200");
    expect(img).toHaveAttribute("height", "48");
  });

  it("applies custom alt text", () => {
    render(<Logo alt="넥슨 로고" />);
    expect(screen.getByRole("img", { name: "넥슨 로고" })).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<Logo className="my-logo" />);
    expect(screen.getByRole("img")).toHaveClass("my-logo");
  });
});
