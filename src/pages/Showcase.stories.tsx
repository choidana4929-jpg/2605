import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Showcase } from "./Showcase";

const meta = {
  title: "Pages/Showcase",
  component: Showcase,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/?node-id=7-1228",
    },
  },
} satisfies Meta<typeof Showcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("추천게임")).toBeInTheDocument();
    await expect(canvas.getByText("전체 게임")).toBeInTheDocument();
    await expect(canvas.getByText("NEXON ID 로그인")).toBeInTheDocument();
    await expect(
      canvas.getByPlaceholderText("게임명 검색"),
    ).toBeInTheDocument();
  },
};
