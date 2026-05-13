import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("children을 렌더링한다", () => {
    render(<Button>클릭</Button>);
    expect(screen.getByRole("button", { name: "클릭" })).toBeInTheDocument();
  });

  it("기본 variant는 primary다", () => {
    render(<Button>버튼</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveClass("btn--primary");
  });

  it("기본 size는 md다", () => {
    render(<Button>버튼</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveClass("btn--md");
  });

  it("variant prop에 따라 클래스가 적용된다", () => {
    const { rerender } = render(<Button variant="secondary">버튼</Button>);
    expect(screen.getByRole("button")).toHaveClass("btn--secondary");

    rerender(<Button variant="outline">버튼</Button>);
    expect(screen.getByRole("button")).toHaveClass("btn--outline");
  });

  it("size prop에 따라 클래스가 적용된다", () => {
    const { rerender } = render(<Button size="lg">버튼</Button>);
    expect(screen.getByRole("button")).toHaveClass("btn--lg");

    rerender(<Button size="sm">버튼</Button>);
    expect(screen.getByRole("button")).toHaveClass("btn--sm");
  });

  it("disabled 상태에서는 클릭이 동작하지 않는다", async () => {
    const handleClick = vi.fn();
    render(
      <Button disabled onClick={handleClick}>
        버튼
      </Button>,
    );
    const btn = screen.getByRole("button");
    expect(btn).toBeDisabled();
    await userEvent.click(btn);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("클릭 핸들러가 호출된다", async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>버튼</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("className prop이 추가된다", () => {
    render(<Button className="custom-class">버튼</Button>);
    expect(screen.getByRole("button")).toHaveClass("custom-class");
  });
});
