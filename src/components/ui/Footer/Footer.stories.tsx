import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Footer } from "./Footer";

const meta = {
  title: "UI/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/?node-id=17-289",
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Default — Figma 디자인 기본값                                       */
/* ------------------------------------------------------------------ */
export const Default: Story = {
  name: "Default",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("이용약관")).toBeInTheDocument();
    await expect(canvas.getByText("회사소개")).toBeInTheDocument();
    await expect(
      canvas.getByText("© NEXON Korea Corporation All Rights Reserved."),
    ).toBeInTheDocument();
  },
};

/* ------------------------------------------------------------------ */
/* WithHrefs — 모든 링크에 href 적용                                   */
/* ------------------------------------------------------------------ */
export const WithHrefs: Story = {
  name: "With Hrefs",
  args: {
    linkGroups: [
      [
        { label: "이용약관", href: "#" },
        { label: "개인정보처리방침", href: "#" },
        { label: "청소년보호정책", href: "#" },
        { label: "게임IP사용가이드", href: "#" },
        { label: "게임시간선택제", href: "#" },
        { label: "고객센터", href: "#" },
        { label: "전체서비스", href: "#" },
      ],
      [
        { label: "회사소개", href: "#" },
        { label: "채용안내", href: "#" },
        { label: "윤리경영", href: "#" },
        { label: "넥슨브랜드가이드", href: "#" },
        { label: "광고문의", href: "#" },
        { label: "넥슨PC방", href: "#" },
        { label: "넥슨에센셜", href: "#" },
      ],
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const termsLink = canvas.getByRole("link", { name: "이용약관" });
    await expect(termsLink).toBeInTheDocument();
    await expect(termsLink).toHaveAttribute("href", "#");
  },
};

/* ------------------------------------------------------------------ */
/* CustomLinks — 영문 링크 오버라이드 예시                              */
/* ------------------------------------------------------------------ */
export const CustomLinks: Story = {
  name: "Custom Links",
  args: {
    linkGroups: [
      [
        { label: "Terms", href: "/terms" },
        { label: "Privacy", href: "/privacy" },
        { label: "Youth Policy", href: "/youth" },
        { label: "Support", href: "/support" },
      ],
      [
        { label: "About", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Brand", href: "/brand" },
      ],
    ],
    companyInfo: [
      "NEXON Korea Corp. CEO Daehyun Kang, Jungwook Kim 7, Pangyo-ro 256beon-gil, Bundang-gu, Seongnam-si, Gyeonggi-do",
      "Tel : 1588-7701  Fax : 0502-258-8322  E-mail : contact-us@nexon.co.kr",
    ],
    copyright: "© NEXON Korea Corporation All Rights Reserved.",
  },
};
