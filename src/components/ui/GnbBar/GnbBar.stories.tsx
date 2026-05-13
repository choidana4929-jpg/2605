import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { GnbBar } from "./GnbBar";

const meta = {
  title: "UI/GnbBar",
  component: GnbBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/?node-id=7-1157",
    },
  },
} satisfies Meta<typeof GnbBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Default — Figma 디자인 기본값                                       */
/* ------------------------------------------------------------------ */
export const Default: Story = {
  name: "Default",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("메뉴")).toBeInTheDocument();
    await expect(canvas.getByText("회원가입")).toBeInTheDocument();
    await expect(
      canvas.getByRole("button", { name: "로그인" }),
    ).toBeInTheDocument();
    await expect(canvas.getByAltText("NEXON")).toBeInTheDocument();
  },
};

/* ------------------------------------------------------------------ */
/* WithHandlers — 핸들러가 모두 연결된 변형                              */
/* ------------------------------------------------------------------ */
export const WithHandlers: Story = {
  name: "With Handlers",
  args: {
    onMenuClick: fn(),
    onCardClick: fn(),
    onLocationClick: fn(),
    onSignupClick: fn(),
    onLoginClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "로그인" }));
    await expect(args.onLoginClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByText("회원가입"));
    await expect(args.onSignupClick).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByRole("button", { name: "메뉴" }));
    await expect(args.onMenuClick).toHaveBeenCalledTimes(1);
  },
};

/* ------------------------------------------------------------------ */
/* CustomLabels — 라벨 오버라이드                                       */
/* ------------------------------------------------------------------ */
export const CustomLabels: Story = {
  name: "Custom Labels",
  args: {
    menuLabel: "Menu",
    signupLabel: "Sign up",
    loginLabel: "Log in",
  },
};
