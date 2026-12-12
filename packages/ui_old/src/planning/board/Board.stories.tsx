import type { Meta, StoryObj } from "@storybook/react-vite";

import { BoardCard, BoardCardComments, BoardColumn } from "./Board";

const cardMeta = {
  args: { meta: "Due Friday · 2 comments", state: "default", title: "Confirm Friday booking" },
  component: BoardCard,
  tags: ["autodocs"],
  title: "UI Old/Planning/BoardCard",
} satisfies Meta<typeof BoardCard>;
export default cardMeta;
type CardStory = StoryObj<typeof cardMeta>;

export const Default: CardStory = {};
export const Focused: CardStory = { args: { state: "focused" } };
export const Moving: CardStory = { args: { state: "moving" } };

const columnMeta = {
  args: {
    cards: [
      { id: "1", meta: "Due Friday", title: "Confirm Friday booking" },
      { id: "2", meta: "Due Monday", title: "Send invoice" },
    ],
    title: "Doing",
  },
  component: BoardColumn,
  tags: ["autodocs"],
  title: "UI Old/Planning/BoardColumn",
} satisfies Meta<typeof BoardColumn>;
export const Filled: StoryObj<typeof columnMeta> = {
  ...columnMeta,
  args: { ...columnMeta.args, onAddCard: () => undefined },
};
export const Empty: StoryObj<typeof columnMeta> = {
  ...columnMeta,
  args: { cards: [], title: "Done" },
};
export const Loading: StoryObj<typeof columnMeta> = {
  ...columnMeta,
  args: { loading: true, title: "Done" },
};

const commentsMeta = {
  args: { comments: ["Table for six confirmed."], state: "ready" },
  component: BoardCardComments,
  tags: ["autodocs"],
  title: "UI Old/Planning/BoardCardComments",
} satisfies Meta<typeof BoardCardComments>;
export const CommentsReady: StoryObj<typeof commentsMeta> = { ...commentsMeta };
export const CommentsEmpty: StoryObj<typeof commentsMeta> = {
  ...commentsMeta,
  args: { state: "empty" },
};
export const CommentsError: StoryObj<typeof commentsMeta> = {
  ...commentsMeta,
  args: { state: "error" },
};
export const CommentsLoading: StoryObj<typeof commentsMeta> = {
  ...commentsMeta,
  args: { state: "loading" },
};
