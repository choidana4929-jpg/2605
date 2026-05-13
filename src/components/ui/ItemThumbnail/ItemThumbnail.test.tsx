import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ItemThumbnail } from "./ItemThumbnail";

describe("ItemThumbnail", () => {
  it("renders an image with given src and alt", () => {
    render(<ItemThumbnail src="/sample.jpg" alt="Sample" />);
    const img = screen.getByRole("img", { name: "Sample" });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/sample.jpg");
  });

  it("applies default 153x192 dimensions to the wrapper", () => {
    render(<ItemThumbnail src="/sample.jpg" alt="Sample" />);
    const wrapper = screen.getByRole("img", { name: "Sample" }).parentElement;
    expect(wrapper).toHaveStyle({ width: "153px", height: "192px" });
  });

  it("applies custom width and height", () => {
    render(
      <ItemThumbnail src="/sample.jpg" alt="Sample" width={240} height={240} />,
    );
    const wrapper = screen.getByRole("img", { name: "Sample" }).parentElement;
    expect(wrapper).toHaveStyle({ width: "240px", height: "240px" });
  });

  it("applies custom className on the wrapper", () => {
    render(
      <ItemThumbnail src="/sample.jpg" alt="Sample" className="my-thumb" />,
    );
    const wrapper = screen.getByRole("img", { name: "Sample" }).parentElement;
    expect(wrapper).toHaveClass("my-thumb");
  });
});
