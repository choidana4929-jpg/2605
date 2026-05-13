import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { CardItem } from "./CardItem";
import type { CardItemPlatform } from "./CardItem";

const sampleImage =
  "https://www.figma.com/api/mcp/asset/ec5a26cb-ea0d-4e18-996b-9705035f6cdb";

const meta = {
  title: "UI/CardItem",
  component: CardItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/?node-id=9-597",
    },
  },
  argTypes: {
    layout: {
      control: "inline-radio",
      options: ["vertical", "horizontal"],
    },
    state: {
      control: "inline-radio",
      options: ["default", "hover"],
    },
    platforms: {
      control: "check",
      options: ["desktop", "mobile"],
    },
  },
} satisfies Meta<typeof CardItem>;

export default meta;
type Story = StoryObj<typeof meta>;

const baseArgs = {
  name: "game name",
  category: "game category",
  imageSrc: sampleImage,
  imageAlt: "Game thumbnail",
  showUpdateBadge: true,
  platforms: ["desktop", "mobile"] as CardItemPlatform[],
};

export const VerticalDefault: Story = {
  args: { ...baseArgs, layout: "vertical", state: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("game name")).toBeInTheDocument();
    await expect(canvas.getByText("game category")).toBeInTheDocument();
    await expect(canvas.getByText("업뎃")).toBeInTheDocument();
  },
};

export const VerticalHover: Story = {
  args: { ...baseArgs, layout: "vertical", state: "hover" },
};

export const HorizontalDefault: Story = {
  args: { ...baseArgs, layout: "horizontal", state: "default" },
};

export const HorizontalHover: Story = {
  args: { ...baseArgs, layout: "horizontal", state: "hover" },
};

export const WithoutUpdateBadge: Story = {
  args: { ...baseArgs, layout: "vertical", showUpdateBadge: false },
};

export const DesktopOnly: Story = {
  args: { ...baseArgs, layout: "vertical", platforms: ["desktop"] },
};

export const Clickable: Story = {
  args: {
    ...baseArgs,
    layout: "vertical",
    onClick: () => {
      // eslint-disable-next-line no-alert
      alert("CardItem clicked");
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await userEvent.hover(button);
    await expect(button).toBeInTheDocument();
  },
};
