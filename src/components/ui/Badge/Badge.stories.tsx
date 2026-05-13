import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Badge } from "./Badge";

const meta = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/-%EC%8B%A4%EC%8A%A4%EC%9A%A9--%EB%84%A5%EC%8A%A8-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy-?node-id=8-72",
    },
  },
  argTypes: {
    type: {
      control: "select",
      options: ["pick", "recommend", "update"],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pick: Story = {
  args: { type: "pick" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const badge = canvas.getByText("Pick");
    await expect(badge).toBeInTheDocument();
  },
};

export const Recommend: Story = {
  args: { type: "recommend" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const badge = canvas.getByText("추천");
    await expect(badge).toBeInTheDocument();
  },
};

export const Update: Story = {
  args: { type: "update" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const badge = canvas.getByText("업뎃");
    await expect(badge).toBeInTheDocument();
  },
};

export const AllVariants: Story = {
  args: { type: "pick" },
  render: () => (
    <div style={{ display: "flex", gap: "var(--spacing-xs)" }}>
      <Badge type="pick" />
      <Badge type="recommend" />
      <Badge type="update" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Pick")).toBeInTheDocument();
    await expect(canvas.getByText("추천")).toBeInTheDocument();
    await expect(canvas.getByText("업뎃")).toBeInTheDocument();
  },
};
