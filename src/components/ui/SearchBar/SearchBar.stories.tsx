import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { SearchBar } from "./SearchBar";

const meta = {
  title: "UI/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/?node-id=9-1669",
    },
  },
  args: {
    width: 300,
    placeholder: "게임명 검색",
  },
  argTypes: {
    width: {
      control: { type: "number" },
      description: "입력창 너비 (px)",
    },
    placeholder: {
      control: "text",
      description: "Placeholder 텍스트",
    },
    onSearch: {
      action: "search",
      description: "검색 아이콘 클릭 시 호출",
    },
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Default",
  args: { width: 300, placeholder: "게임명 검색" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText("게임명 검색");
    await expect(input).toBeInTheDocument();
    await userEvent.type(input, "마비노기");
    await expect(input).toHaveValue("마비노기");
  },
};

export const Wide: Story = {
  name: "넓은 폭",
  args: { width: 480 },
};

export const Controlled: Story = {
  name: "Controlled",
  render: (args) => {
    const [value, setValue] = useState("");
    return (
      <SearchBar
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    );
  },
};
