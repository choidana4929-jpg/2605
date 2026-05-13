import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { GnbBar } from "./GnbBar";

describe("GnbBar", () => {
  it("기본 라벨이 모두 표시된다", () => {
    render(<GnbBar />);
    expect(screen.getByText("메뉴")).toBeInTheDocument();
    expect(screen.getByText("회원가입")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "로그인" })).toBeInTheDocument();
  });

  it("NEXON 로고가 렌더된다", () => {
    render(<GnbBar />);
    expect(screen.getByAltText("NEXON")).toBeInTheDocument();
  });

  it("라벨 props 오버라이드가 적용된다", () => {
    render(
      <GnbBar menuLabel="Menu" signupLabel="Sign up" loginLabel="Log in" />,
    );
    expect(screen.getByText("Menu")).toBeInTheDocument();
    expect(screen.getByText("Sign up")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Log in" })).toBeInTheDocument();
  });

  it("로그인 버튼 클릭 시 onLoginClick이 호출된다", () => {
    const handler = vi.fn();
    render(<GnbBar onLoginClick={handler} />);
    fireEvent.click(screen.getByRole("button", { name: "로그인" }));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("회원가입 클릭 시 onSignupClick이 호출된다", () => {
    const handler = vi.fn();
    render(<GnbBar onSignupClick={handler} />);
    fireEvent.click(screen.getByText("회원가입"));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("메뉴 아이콘 클릭 시 onMenuClick이 호출된다", () => {
    const handler = vi.fn();
    render(<GnbBar onMenuClick={handler} />);
    fireEvent.click(screen.getByRole("button", { name: "메뉴" }));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("className prop이 nav 루트에 추가된다", () => {
    const { container } = render(<GnbBar className="custom-gnb" />);
    const navEl = container.querySelector("nav");
    expect(navEl).toHaveClass("custom-gnb");
    expect(navEl).toHaveClass("gnb-bar");
  });
});
