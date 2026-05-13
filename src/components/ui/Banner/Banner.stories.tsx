import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Banner } from "./Banner";
import bannerImage from "../../../assets/banner/banner-werewolf.png";

const DEFAULT_ALT =
  "마비노기 모바일 - 달밤의 늑대인간 카카오톡 이모티콘 신규출시";

const meta = {
  title: "UI/Banner",
  component: Banner,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/?node-id=45-328",
    },
  },
  args: {
    src: bannerImage,
    alt: DEFAULT_ALT,
  },
  argTypes: {
    src: {
      control: "text",
      description: "배너 이미지 URL",
    },
    alt: {
      control: "text",
      description: "접근성 대체 텍스트",
    },
    href: {
      control: "text",
      description: "클릭 시 이동할 링크",
    },
    className: {
      control: "text",
      description: "추가 클래스",
    },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Default — 링크 없는 단순 배너                                        */
/* ------------------------------------------------------------------ */
export const Default: Story = {
  name: "Default",
  args: {
    src: bannerImage,
    alt: DEFAULT_ALT,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = canvas.getByAltText(DEFAULT_ALT);
    await expect(img).toBeInTheDocument();
  },
};

/* ------------------------------------------------------------------ */
/* WithLink — href 지정 시 a 태그로 감싸짐                              */
/* ------------------------------------------------------------------ */
export const WithLink: Story = {
  name: "With Link",
  args: {
    src: bannerImage,
    alt: DEFAULT_ALT,
    href: "https://example.com",
  },
};
