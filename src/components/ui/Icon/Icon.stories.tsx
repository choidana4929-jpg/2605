import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { Icon } from "./Icon";
import type { IconName } from "./Icon";

const meta = {
  title: "UI/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/-%EC%8B%A4%EC%8A%A4%EC%9A%A9--%EB%84%A5%EC%8A%A8-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy-?node-id=5-1437",
    },
  },
  args: {
    name: "location" as IconName,
    size: 24,
  },
  argTypes: {
    name: {
      control: "select",
      options: [
        "location",
        "search",
        "chevronLeft",
        "chevronRight",
        "menu",
        "newpage",
        "desktop",
        "mobile",
        "card",
      ] satisfies IconName[],
    },
    size: { control: { type: "number", min: 12, max: 64, step: 4 } },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { name: "location", size: 24 },
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg");
    await expect(svg).not.toBeNull();
    await expect(svg?.getAttribute("fill")).toBe("currentColor");
    await expect(svg?.getAttribute("viewBox")).toBe("0 0 24 24");
  },
};

export const Location: Story = { args: { name: "location", size: 24 } };
export const Search: Story = { args: { name: "search", size: 24 } };
export const ChevronLeft: Story = { args: { name: "chevronLeft", size: 24 } };
export const ChevronRight: Story = {
  args: { name: "chevronRight", size: 24 },
};
export const Menu: Story = { args: { name: "menu", size: 24 } };
export const Newpage: Story = { args: { name: "newpage", size: 24 } };
export const Desktop: Story = { args: { name: "desktop", size: 24 } };
export const Mobile: Story = { args: { name: "mobile", size: 24 } };
export const Card: Story = { args: { name: "card", size: 24 } };

export const AllIcons: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-md)",
        flexWrap: "wrap",
        alignItems: "center",
        padding: "var(--spacing-md)",
        color: "var(--color-icon-grey)",
      }}
    >
      {(
        [
          "location",
          "search",
          "chevronLeft",
          "chevronRight",
          "menu",
          "newpage",
          "desktop",
          "mobile",
          "card",
        ] as IconName[]
      ).map((name) => (
        <div
          key={name}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-xxs)",
          }}
        >
          <Icon name={name} size={24} aria-label={name} />
          <span
            style={{
              fontSize: "var(--font-size-10)",
              color: "var(--color-text-secondary)",
            }}
          >
            {name}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const WithTokenColor: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-xl)",
        padding: "var(--spacing-md)",
      }}
    >
      <Icon
        name="search"
        size={24}
        style={{ color: "var(--color-icon-grey)" }}
        aria-label="icon-grey"
      />
      <Icon
        name="search"
        size={24}
        style={{ color: "var(--color-icon-light-grey)" }}
        aria-label="icon-light-grey"
      />
      <Icon
        name="search"
        size={24}
        style={{ color: "var(--color-text-recommend)" }}
        aria-label="recommend"
      />
    </div>
  ),
};
