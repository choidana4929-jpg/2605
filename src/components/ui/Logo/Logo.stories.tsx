import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Logo } from "./Logo";

const meta = {
  title: "UI/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/-%EC%8B%A4%EC%8A%A4%EC%9A%A9--%EB%84%A5%EC%8A%A8-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy-?node-id=6-1248",
    },
  },
  argTypes: {
    width: { control: { type: "number" } },
    height: { control: "number" },
    alt: { control: "text" },
    className: { control: "text" },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    width: 100,
    height: 24,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = canvas.getByRole("img", { name: "NEXON" });
    await expect(img).toBeInTheDocument();
    await expect(img).toHaveAttribute("src", "/logo-nexon.png");
  },
};

export const Large: Story = {
  args: {
    width: 200,
    height: 48,
  },
};

export const Small: Story = {
  args: {
    width: 60,
    height: 14,
  },
};
