import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { useState } from "react";
import { Pagination } from "./Pagination";

const meta = {
  title: "UI/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/yxmrxOO9ehhDzEOKkOVUcp/-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%84%A5%EC%8A%A8-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy-?node-id=7-1158",
    },
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#1a1a1a" }],
    },
  },
  args: {
    gameName: "game name",
    eventName: "event name",
    isActive: false,
    disabled: false,
  },
  argTypes: {
    gameName: {
      control: "text",
      description: "게임 이름 (작은 텍스트, 위쪽 줄)",
    },
    eventName: {
      control: "text",
      description: "이벤트 이름 (큰 텍스트, 아래쪽 줄)",
    },
    isActive: {
      control: "boolean",
      description: "현재 활성화된 페이지인지 여부",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 상태",
    },
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ------------------------------------------------------------------ */
/* Default                                                              */
/* ------------------------------------------------------------------ */
export const Default: Story = {
  name: "state=default",
  args: {
    gameName: "game name",
    eventName: "event name",
    isActive: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const item = canvas.getByRole("button", { name: /event name/i });
    await expect(item).toBeInTheDocument();
    await expect(item).not.toBeDisabled();
    await expect(item).not.toHaveAttribute("data-active");
    await userEvent.click(item);
  },
};

/* ------------------------------------------------------------------ */
/* Active                                                               */
/* ------------------------------------------------------------------ */
export const Active: Story = {
  name: "state=active",
  args: {
    gameName: "game name",
    eventName: "event name",
    isActive: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const item = canvas.getByRole("button", { name: /event name/i });
    await expect(item).toBeInTheDocument();
    await expect(item).toHaveAttribute("data-active");
  },
};

/* ------------------------------------------------------------------ */
/* Custom text                                                          */
/* ------------------------------------------------------------------ */
export const CustomText: Story = {
  name: "Custom text",
  args: {
    gameName: "메이플스토리",
    eventName: "썸머 이벤트 진행 중",
    isActive: true,
  },
};

/* ------------------------------------------------------------------ */
/* Long text (ellipsis)                                                 */
/* ------------------------------------------------------------------ */
export const LongText: Story = {
  name: "긴 텍스트 (말줄임 처리)",
  args: {
    gameName: "메이플스토리",
    eventName: "아주아주아주아주아주 긴 이벤트 이름 테스트",
    isActive: false,
  },
};

/* ------------------------------------------------------------------ */
/* Disabled                                                             */
/* ------------------------------------------------------------------ */
export const DisabledDefault: Story = {
  name: "state=default / Disabled",
  args: {
    gameName: "game name",
    eventName: "event name",
    isActive: false,
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const item = canvas.getByRole("button", { name: /event name/i });
    await expect(item).toBeDisabled();
  },
};

/* ------------------------------------------------------------------ */
/* Group 예시 — 스와이퍼 페이지네이션 모킹                              */
/* ------------------------------------------------------------------ */
const groupItems = [
  { gameName: "메이플스토리", eventName: "썸머 이벤트" },
  { gameName: "던전앤파이터", eventName: "신규 캐릭터 출시" },
  { gameName: "FC 온라인", eventName: "월드컵 챔피언십" },
  { gameName: "카트라이더", eventName: "신규 트랙 업데이트" },
];

export const Group: Story = {
  name: "Group 예시",
  render: () => {
    const [activeIndex, setActiveIndex] = useState(0);
    return (
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-xs)",
          overflowX: "auto",
          padding: "var(--spacing-md)",
          backgroundColor: "var(--color-background-footer)",
        }}
      >
        {groupItems.map((item, idx) => (
          <Pagination
            key={item.eventName}
            gameName={item.gameName}
            eventName={item.eventName}
            isActive={idx === activeIndex}
            onClick={() => setActiveIndex(idx)}
          />
        ))}
      </div>
    );
  },
};
