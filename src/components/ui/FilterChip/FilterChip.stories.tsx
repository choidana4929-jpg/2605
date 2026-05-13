import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { FilterChip } from "./FilterChip";

const meta = {
  title: "UI/FilterChip",
  component: FilterChip,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%84%A5%EC%8A%A8-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy-?node-id=9-150",
    },
  },
  args: {
    label: "filter",
    isActive: false,
    disabled: false,
  },
  argTypes: {
    label: {
      control: "text",
      description: "필터 레이블 텍스트 (자동으로 대문자 표시)",
    },
    isActive: {
      control: "boolean",
      description: "선택(활성화) 상태",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 상태",
    },
  },
} satisfies Meta<typeof FilterChip>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Default                                                              */
/* ------------------------------------------------------------------ */
export const Default: Story = {
  name: "state=default",
  args: {
    label: "filter",
    isActive: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByRole("button", { name: /filter/i });
    await expect(chip).toBeInTheDocument();
    await expect(chip).not.toBeDisabled();
    await expect(chip).not.toHaveAttribute("data-active");
    await userEvent.click(chip);
  },
};

/* ------------------------------------------------------------------ */
/* Active                                                               */
/* ------------------------------------------------------------------ */
export const Active: Story = {
  name: "state=active",
  args: {
    label: "filter",
    isActive: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByRole("button", { name: /filter/i });
    await expect(chip).toBeInTheDocument();
    await expect(chip).toHaveAttribute("data-active");
  },
};

/* ------------------------------------------------------------------ */
/* Custom label                                                         */
/* ------------------------------------------------------------------ */
export const CustomLabel: Story = {
  name: "Custom label",
  args: {
    label: "신규",
    isActive: false,
  },
};

export const CustomLabelActive: Story = {
  name: "Custom label / Active",
  args: {
    label: "신규",
    isActive: true,
  },
};

/* ------------------------------------------------------------------ */
/* Disabled                                                             */
/* ------------------------------------------------------------------ */
export const DisabledDefault: Story = {
  name: "state=default / Disabled",
  args: {
    label: "filter",
    isActive: false,
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByRole("button", { name: /filter/i });
    await expect(chip).toBeDisabled();
  },
};

export const DisabledActive: Story = {
  name: "state=active / Disabled",
  args: {
    label: "filter",
    isActive: true,
    disabled: true,
  },
};

/* ------------------------------------------------------------------ */
/* Group 예시                                                           */
/* ------------------------------------------------------------------ */
export const Group: Story = {
  name: "Group 예시",
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-xs)",
        flexWrap: "wrap",
        backgroundColor: "var(--color-background-footer)",
        padding: "var(--spacing-md)",
        borderRadius: "var(--radius-sm)",
      }}
    >
      <FilterChip label="전체" isActive />
      <FilterChip label="신규" />
      <FilterChip label="인기" />
      <FilterChip label="추천" />
      <FilterChip label="무료" />
    </div>
  ),
};
