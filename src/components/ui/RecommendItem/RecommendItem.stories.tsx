import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { RecommendItem } from "./RecommendItem";

const sampleImage =
  "https://www.figma.com/api/mcp/asset/6d3dbade-6ad0-42fb-a054-7a2aa0e576f0";

const meta = {
  title: "UI/RecommendItem",
  component: RecommendItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/?node-id=8-113",
    },
  },
  argTypes: {
    badge: {
      control: "select",
      options: ["pick", "recommend", "update", null],
    },
  },
} satisfies Meta<typeof RecommendItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    imageSrc: sampleImage,
    imageAlt: "Game thumbnail",
    name: "Game name",
    badge: "pick",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Game name")).toBeInTheDocument();
    await expect(canvas.getByText("Pick")).toBeInTheDocument();
  },
};

export const Hover: Story = {
  args: {
    imageSrc: sampleImage,
    imageAlt: "Game thumbnail",
    name: "Game name",
    badge: "pick",
    onClick: () => {},
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByRole("button");
    await userEvent.hover(card);
    await expect(card).toBeInTheDocument();
  },
};

export const BadgeRecommend: Story = {
  args: {
    imageSrc: sampleImage,
    imageAlt: "Game thumbnail",
    name: "추천 게임",
    badge: "recommend",
  },
};

export const BadgeUpdate: Story = {
  args: {
    imageSrc: sampleImage,
    imageAlt: "Game thumbnail",
    name: "업뎃 게임",
    badge: "update",
  },
};

export const WithoutBadge: Story = {
  args: {
    imageSrc: sampleImage,
    imageAlt: "Game thumbnail",
    name: "Game name",
    badge: null,
  },
};

export const Clickable: Story = {
  args: {
    imageSrc: sampleImage,
    imageAlt: "Game thumbnail",
    name: "Click me",
    badge: "pick",
    onClick: () => {
      // eslint-disable-next-line no-alert
      alert("clicked");
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await expect(button).toBeInTheDocument();
  },
};
