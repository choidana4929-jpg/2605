import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./Pagination";

describe("Pagination", () => {
  describe("렌더링", () => {
    it("gameName과 eventName 텍스트를 렌더링한다", () => {
      render(<Pagination gameName="메이플" eventName="썸머 이벤트" />);
      expect(screen.getByText("메이플")).toBeInTheDocument();
      expect(screen.getByText("썸머 이벤트")).toBeInTheDocument();
    });

    it("기본 상태는 data-active 속성이 없다", () => {
      render(<Pagination gameName="g" eventName="e" />);
      expect(screen.getByRole("button")).not.toHaveAttribute("data-active");
    });

    it("isActive=true일 때 data-active 속성이 있다", () => {
      render(<Pagination gameName="g" eventName="e" isActive />);
      expect(screen.getByRole("button")).toHaveAttribute("data-active");
    });

    it("disabled=true일 때 버튼이 비활성화된다", () => {
      render(<Pagination gameName="g" eventName="e" disabled />);
      expect(screen.getByRole("button")).toBeDisabled();
    });

    it("type 속성이 button이다", () => {
      render(<Pagination gameName="g" eventName="e" />);
      expect(screen.getByRole("button")).toHaveAttribute("type", "button");
    });
  });

  describe("인터랙션", () => {
    it("클릭 시 onClick 핸들러가 호출된다", async () => {
      const onClick = vi.fn();
      render(<Pagination gameName="g" eventName="e" onClick={onClick} />);
      await userEvent.click(screen.getByRole("button"));
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("disabled 상태에서는 클릭이 동작하지 않는다", async () => {
      const onClick = vi.fn();
      render(
        <Pagination gameName="g" eventName="e" disabled onClick={onClick} />,
      );
      await userEvent.click(screen.getByRole("button"));
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe("className / style 전달", () => {
    it("className이 적용된다", () => {
      render(
        <Pagination gameName="g" eventName="e" className="custom-class" />,
      );
      expect(screen.getByRole("button")).toHaveClass("custom-class");
    });

    it("style이 적용된다", () => {
      render(
        <Pagination gameName="g" eventName="e" style={{ opacity: 0.5 }} />,
      );
      expect(screen.getByRole("button")).toHaveStyle({ opacity: "0.5" });
    });
  });
});
