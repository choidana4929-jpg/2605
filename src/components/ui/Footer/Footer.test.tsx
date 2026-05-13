import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("기본 렌더 시 모든 기본 링크 라벨이 표시된다", () => {
    render(<Footer />);

    // 첫 번째 그룹
    expect(screen.getByText("이용약관")).toBeInTheDocument();
    expect(screen.getByText("개인정보처리방침")).toBeInTheDocument();
    expect(screen.getByText("청소년보호정책")).toBeInTheDocument();
    expect(screen.getByText("게임IP사용가이드")).toBeInTheDocument();
    expect(screen.getByText("게임시간선택제")).toBeInTheDocument();
    expect(screen.getByText("고객센터")).toBeInTheDocument();
    expect(screen.getByText("전체서비스")).toBeInTheDocument();

    // 두 번째 그룹
    expect(screen.getByText("회사소개")).toBeInTheDocument();
    expect(screen.getByText("채용안내")).toBeInTheDocument();
    expect(screen.getByText("윤리경영")).toBeInTheDocument();
    expect(screen.getByText("넥슨브랜드가이드")).toBeInTheDocument();
    expect(screen.getByText("광고문의")).toBeInTheDocument();
    expect(screen.getByText("넥슨PC방")).toBeInTheDocument();
    expect(screen.getByText("넥슨에센셜")).toBeInTheDocument();
  });

  it("linkGroups props 오버라이드 시 해당 라벨이 표시된다", () => {
    render(<Footer linkGroups={[[{ label: "Foo" }, { label: "Bar" }]]} />);

    expect(screen.getByText("Foo")).toBeInTheDocument();
    expect(screen.getByText("Bar")).toBeInTheDocument();
    // 기본 라벨은 사라져야 함
    expect(screen.queryByText("이용약관")).not.toBeInTheDocument();
  });

  it("href 있는 항목은 <a>, 없는 항목은 <span>으로 렌더된다", () => {
    render(
      <Footer
        linkGroups={[
          [{ label: "WithHref", href: "/here" }, { label: "NoHref" }],
        ]}
      />,
    );

    const anchor = screen.getByText("WithHref");
    expect(anchor.tagName).toBe("A");
    expect(anchor).toHaveAttribute("href", "/here");

    const span = screen.getByText("NoHref");
    expect(span.tagName).toBe("SPAN");
  });

  it("저작권 텍스트가 렌더된다", () => {
    render(<Footer />);
    expect(
      screen.getByText("© NEXON Korea Corporation All Rights Reserved."),
    ).toBeInTheDocument();
  });

  it("copyright props 오버라이드가 적용된다", () => {
    render(<Footer copyright="© 2026 Custom" />);
    expect(screen.getByText("© 2026 Custom")).toBeInTheDocument();
  });

  it("companyInfo props 오버라이드가 적용된다", () => {
    render(<Footer companyInfo={["line one", "line two"]} />);
    expect(screen.getByText("line one")).toBeInTheDocument();
    expect(screen.getByText("line two")).toBeInTheDocument();
  });

  it("className prop이 footer 루트에 추가된다", () => {
    const { container } = render(<Footer className="custom-footer" />);
    const footerEl = container.querySelector("footer");
    expect(footerEl).toHaveClass("custom-footer");
    expect(footerEl).toHaveClass("footer");
  });
});
