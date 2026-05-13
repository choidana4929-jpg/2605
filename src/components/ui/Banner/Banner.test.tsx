import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Banner } from "./Banner";

const SRC = "/banner-werewolf.png";
const ALT = "마비노기 모바일 - 달밤의 늑대인간 카카오톡 이모티콘 신규출시";

describe("Banner", () => {
  it("alt와 src로 img가 렌더링된다", () => {
    render(<Banner src={SRC} alt={ALT} />);
    const img = screen.getByAltText(ALT);
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", SRC);
  });

  it("href prop이 있으면 a 태그로 감싸진다", () => {
    render(<Banner src={SRC} alt={ALT} href="https://example.com" />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "https://example.com");
    // a 태그 안에 img가 포함되어야 한다
    expect(link).toContainElement(screen.getByAltText(ALT));
  });

  it("href prop이 없으면 a 태그로 감싸지지 않는다", () => {
    render(<Banner src={SRC} alt={ALT} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("className prop이 추가된다", () => {
    const { container } = render(
      <Banner src={SRC} alt={ALT} className="custom-class" />,
    );
    const wrapper = container.querySelector('[data-component="banner"]');
    expect(wrapper).toHaveClass("custom-class");
  });
});
