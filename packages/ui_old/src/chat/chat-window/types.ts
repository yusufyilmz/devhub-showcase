import type { ReactNode, Ref } from "react";

import type { ChatComposerOptions } from "../types";

export type ChatStarterIcon = "pen" | "lines" | "layout";

/** A suggested first message, shown as a card under the composer. */
export type ChatStarter = {
  detail: string;
  icon: ChatStarterIcon;
  prompt: string;
  title: string;
};

export type ChatWindowProps = {
  /** Small pill above the title. */
  eyebrow?: ReactNode;
  /** First line of the title. */
  title: ReactNode;
  /** Second line of the title, drawn in the theme's accent gradient. */
  titleAccent?: ReactNode;
  description?: ReactNode;
  /** `h1` on the chat page, `h2` when the window sits inside another page. */
  headingLevel?: 1 | 2;
  headingId?: string;
  composer: Omit<ChatComposerOptions, "layout">;
  starters?: readonly ChatStarter[];
  startersLabel?: string;
  /** Line under everything, after the shield icon. */
  note?: ReactNode;
  /** Once a conversation starts, `children` replace the intro and starters. */
  started?: boolean;
  children?: ReactNode;
  /** Content between the composer and the starters, such as errors or status. */
  status?: ReactNode;
  /** Small print such as data-use notices and sources. With a `note`, it opens from an info
   * button beside the note; without one, it shows under the window. */
  footer?: ReactNode;
  /** Accessible name of the note's info button. */
  detailsLabel?: string;
  /** Fill the parent's height with no page scroll; only the conversation scrolls. */
  fit?: boolean;
  /** The conversation's scroll container in `fit` mode. */
  threadRef?: Ref<HTMLDivElement>;
  className?: string;
};
