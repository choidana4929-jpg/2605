import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "버튼",
    variant: "primary",
    size: "md",
    disabled: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline"],
      description: "버튼 스타일 변형",
    },
    size: {
      control: "select",
      options: ["lg", "md", "sm"],
      description: "버튼 크기",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 상태",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Primary                                                              */
/* ------------------------------------------------------------------ */
export const PrimaryLg: Story = {
  name: "Primary / Large",
  args: { variant: "primary", size: "lg", children: "Primary Large" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Primary Large" });
    await expect(button).toBeInTheDocument();
    await expect(button).not.toBeDisabled();
    await userEvent.click(button);
  },
};

export const PrimaryMd: Story = {
  name: "Primary / Medium",
  args: { variant: "primary", size: "md", children: "Primary Medium" },
};

export const PrimarySm: Story = {
  name: "Primary / Small",
  args: { variant: "primary", size: "sm", children: "Primary Small" },
};

/* ------------------------------------------------------------------ */
/* Secondary                                                            */
/* ------------------------------------------------------------------ */
export const SecondaryLg: Story = {
  name: "Secondary / Large",
  args: { variant: "secondary", size: "lg", children: "Secondary Large" },
};

export const SecondaryMd: Story = {
  name: "Secondary / Medium",
  args: { variant: "secondary", size: "md", children: "Secondary Medium" },
};

export const SecondarySm: Story = {
  name: "Secondary / Small",
  args: { variant: "secondary", size: "sm", children: "Secondary Small" },
};

/* ------------------------------------------------------------------ */
/* Outline                                                              */
/* ------------------------------------------------------------------ */
export const OutlineLg: Story = {
  name: "Outline / Large",
  args: { variant: "outline", size: "lg", children: "Outline Large" },
};

export const OutlineMd: Story = {
  name: "Outline / Medium",
  args: { variant: "outline", size: "md", children: "Outline Medium" },
};

export const OutlineSm: Story = {
  name: "Outline / Small",
  args: { variant: "outline", size: "sm", children: "Outline Small" },
};

/* ------------------------------------------------------------------ */
/* Disabled                                                             */
/* ------------------------------------------------------------------ */
export const PrimaryDisabled: Story = {
  name: "Primary / Disabled",
  args: {
    variant: "primary",
    size: "md",
    disabled: true,
    children: "Disabled",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Disabled" });
    await expect(button).toBeDisabled();
  },
};

export const SecondaryDisabled: Story = {
  name: "Secondary / Disabled",
  args: {
    variant: "secondary",
    size: "md",
    disabled: true,
    children: "Disabled",
  },
};

export const OutlineDisabled: Story = {
  name: "Outline / Disabled",
  args: {
    variant: "outline",
    size: "md",
    disabled: true,
    children: "Disabled",
  },
};
