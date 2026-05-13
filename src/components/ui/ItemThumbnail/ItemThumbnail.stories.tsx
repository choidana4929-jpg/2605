import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ItemThumbnail } from "./ItemThumbnail";

const FIGMA_URL =
  "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/-%E1%84%89%E1%85%B5%E1%86%AF%E1%84%89%E1%85%B3%E1%86%B8%E1%84%8B%E1%85%AD%E1%86%BC--%EB%84%A5%EC%8A%A8-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7--Copy-?node-id=8-72";

const meta = {
  title: "UI/ItemThumbnail",
  component: ItemThumbnail,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: FIGMA_URL,
    },
  },
  argTypes: {
    src: { control: "text" },
    alt: { control: "text" },
    width: { control: { type: "number" } },
    height: { control: { type: "number" } },
    className: { control: "text" },
  },
} satisfies Meta<typeof ItemThumbnail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Image1: Story = {
  args: {
    src: "https://picsum.photos/seed/kart/153/192",
    alt: "Image 1",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = canvas.getByRole("img", { name: "Image 1" });
    await expect(img).toBeInTheDocument();
    await expect(img).toHaveAttribute(
      "src",
      "https://picsum.photos/seed/kart/153/192",
    );
  },
};

export const Image2: Story = {
  args: {
    src: "https://picsum.photos/seed/fc/153/192",
    alt: "Image 2",
  },
};

export const CustomSize: Story = {
  args: {
    src: "https://picsum.photos/seed/custom/300/300",
    alt: "Custom size thumbnail",
    width: 240,
    height: 240,
  },
};
