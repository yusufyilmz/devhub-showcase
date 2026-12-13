import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { GroupedVariantGallery } from "../../story-helpers/VariantGallery";
import { Board } from "./Board";
import { BoardExample, columns } from "./Board.examples";
import { BoardCard } from "./BoardCard";
import { BoardCardComments } from "./BoardCardComments";
import { BoardColumn } from "./BoardColumn";

const meta = {
  component: BoardColumn,
  parameters: { layout: "padded" },
  subcomponents: { Board, BoardCard, BoardCardComments },
  tags: ["autodocs"],
  title: "UI/Planning/Board/Board Column",
} satisfies Meta<typeof BoardColumn>;

export default meta;

const boardColumnStory = {
  args: {
    onAddCard: fn(),
    state: "filled",
    title: "Doing",
  },
} satisfies Meta<typeof BoardColumn>;

type BoardColumnStory = StoryObj<typeof boardColumnStory & { component: typeof BoardColumn }>;

const cards = (
  <>
    <BoardCard meta="Due Friday · 2 comments" title="Confirm Friday booking" />
    <BoardCard meta="Due Monday" title="Send venue brief" />
  </>
);

export const Default: BoardColumnStory = {
  ...boardColumnStory,
  args: { ...boardColumnStory.args, children: cards, count: 2 },
};

export const InteractiveBoard: BoardColumnStory = {
  ...boardColumnStory,
  parameters: { controls: { disable: true } },
  render: () => <BoardExample />,
};

export const MoveAndAdd: BoardColumnStory = {
  ...InteractiveBoard,
  play: async ({ canvas, userEvent }) => {
    const todo = within(canvas.getByRole("group", { name: "To do" }));
    const doing = canvas.getByRole("group", { name: "Doing" });
    await userEvent.click(todo.getByRole("checkbox", { name: "Send confirmation" }));
    await expect(todo.getByText("2/2 complete")).toBeVisible();
    const button = todo.getByRole("button", { name: "Move Confirm Friday booking" });
    button.focus();
    await userEvent.keyboard("{Enter}");
    await expect(todo.getByRole("button", { name: "To do · current list" })).toBeDisabled();
    await userEvent.tab();
    await expect(todo.getByRole("button", { name: "Doing" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(doing).toHaveFocus());
    await expect(within(doing).getByRole("checkbox", { name: "Send confirmation" })).toBeChecked();
    await expect(todo.queryByText("Confirm Friday booking")).toBeNull();
    await userEvent.click(todo.getByRole("button", { name: "Add card" }));
    await userEvent.type(
      todo.getByRole("textbox", { name: "Card title" }),
      "Confirm delivery{Enter}",
    );
    await expect(todo.getByText("Confirm delivery")).toBeVisible();
  },
};

export const Variants: BoardColumnStory = {
  ...boardColumnStory,
  render: (args) => (
    <div className="flex flex-wrap items-start gap-md">
      <BoardColumn {...args} state="filled">
        {cards}
      </BoardColumn>
      <BoardColumn {...args} state="empty" />
      <BoardColumn {...args} state="loading" />
    </div>
  ),
};

const boardCardStory = {
  args: {
    meta: "Due Friday · 2 comments",
    state: "default",
    title: "Confirm Friday booking",
  },
  render: (args) => <BoardCard {...args} />,
} satisfies Meta<typeof BoardCard>;

type BoardCardStory = StoryObj<typeof boardCardStory & { component: typeof BoardCard }>;

export const BoardCardDefault: BoardCardStory = { ...boardCardStory };

export const BoardCardVariants: BoardCardStory = {
  ...boardCardStory,
  render: (args) => (
    <div className="flex flex-col gap-md">
      <p className="text-xs text-muted-foreground">Default</p>
      <BoardCard {...args} state="default" />
      <p className="text-xs text-muted-foreground">Focused</p>
      <BoardCard {...args} state="hover" />
      <BoardCard {...args} state="selected" />
      <BoardCard {...args} state="focused" />
      <p className="text-xs text-muted-foreground">Moving</p>
      <BoardCard {...args} state="moving" />
    </div>
  ),
};

const boardCardCommentsStory = {
  args: {
    comments: [
      {
        author: "Alex Rivera",
        body: "Really like this new design. The layout feels so much clearer.",
        id: "alex",
        initials: "AR",
        likeCount: 3,
        replies: [
          {
            author: "Sam Lee",
            body: "Agreed — the new navigation works well.",
            id: "sam",
            initials: "SL",
            likeCount: 3,
            time: "2h ago",
          },
        ],
        time: "3h ago",
      },
      {
        author: "Jordan Kim",
        body: "The mobile layout looks great too.",
        id: "jordan",
        initials: "JK",
        time: "5h ago",
      },
    ],
    currentUser: { initials: "YY" },
    onAddMedia: fn(),
    onLike: fn(),
    onReplyToComment: fn(),
    onRetry: fn(),
    onSubmit: fn(),
    state: "ready",
  },
  render: (args) => <BoardCardComments {...args} />,
} satisfies Meta<typeof BoardCardComments>;

type BoardCardCommentsStory = StoryObj<
  typeof boardCardCommentsStory & { component: typeof BoardCardComments }
>;

export const BoardCardCommentsDefault: BoardCardCommentsStory = { ...boardCardCommentsStory };

export const BoardCardCommentsVariants: BoardCardCommentsStory = {
  ...boardCardCommentsStory,
  render: (args) => (
    <div className="flex flex-col gap-md">
      <p className="text-xs text-muted-foreground">Loading</p>
      <BoardCardComments {...args} label="Loading card comments" state="loading" />
      <p className="text-xs text-muted-foreground">Empty</p>
      <BoardCardComments {...args} label="Empty card comments" state="empty" />
      <p className="text-xs text-muted-foreground">Error</p>
      <BoardCardComments {...args} label="Error card comments" state="error" />
      <p className="text-xs text-muted-foreground">Ready</p>
      <BoardCardComments {...args} label="Ready card comments" state="ready" />
    </div>
  ),
};

const compactCards = (
  <>
    <BoardCard layout="compact" meta="Source and status" title="Add calendar filters" />
    <BoardCard layout="compact" meta="Team and timezone" title="Show availability windows" />
    <BoardCard layout="compact" meta="Checklist and links" title="Review onboarding copy" />
  </>
);

export const CompactColumn: BoardColumnStory = {
  ...boardColumnStory,
  args: { children: compactCards, count: 3, layout: "compact", onAddCard: fn(), title: "Backlog" },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getAllByRole("article")).toHaveLength(3);
    await userEvent.click(canvas.getByRole("button", { name: "Add card" }));
    await expect(args.onAddCard).toHaveBeenCalledOnce();
  },
};

export const CompactColumns: BoardColumnStory = {
  ...CompactColumn,
  play: undefined,
  render: (args) => (
    <div className="flex flex-wrap items-start gap-md">
      <BoardColumn {...args} />
      <BoardColumn layout="compact" title="Done">
        <BoardCard layout="compact" title="Publish profile page" />
      </BoardColumn>
    </div>
  ),
};

export const CompactCard: BoardCardStory = {
  ...boardCardStory,
  args: { layout: "compact", meta: "Source and status", title: "Add calendar filters" },
  decorators: [
    (Story) => (
      <div className="w-[230px] max-w-full">
        <Story />
      </div>
    ),
  ],
};

export const CompactCardVariants: BoardCardStory = {
  ...CompactCard,
  render: (args) => (
    <div className="flex flex-col gap-md">
      <BoardCard {...args} />
      <BoardCard {...args} meta={undefined} />
      <BoardCard {...args} state="hover" />
      <BoardCard {...args} state="selected" />
      <BoardCard {...args} state="focused" />
      <BoardCard {...args} state="moving" />
    </div>
  ),
};

const detailed = {
  assignee: { initials: "AL", name: "Ada Lee" },
  attachmentCount: 2,
  checklist: [
    { checked: true, id: "count", title: "Confirm guest count" },
    { checked: false, id: "send", title: "Send confirmation" },
  ],
  commentCount: 2,
  currentColumnId: "doing",
  due: "Due Friday",
  labels: ["Booking", "Priority"],
  layout: "detailed",
  moveTargets: [{ id: "todo", title: "Backlog" }, ...columns.slice(1)],
  onChecklistChange: fn(),
  onMove: fn(),
  title: "Confirm Friday booking",
} satisfies BoardCardStory["args"];

export const DetailedCard: BoardCardStory = { ...boardCardStory, args: detailed };
export const DetailedFocus: BoardCardStory = {
  ...DetailedCard,
  args: { ...detailed, state: "focused" },
};
export const DetailedMoving: BoardCardStory = {
  ...DetailedCard,
  args: { ...detailed, state: "moving" },
};
export const MoveOpen: BoardCardStory = {
  ...DetailedCard,
  args: { ...detailed, state: "move-open" },
};

export const CancelMove: BoardCardStory = {
  ...DetailedCard,
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Move Confirm Friday booking" });
    await userEvent.click(trigger);
    await expect(canvas.getByRole("button", { name: "Doing · current list" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }));
    await expect(trigger).toHaveFocus();
    await expect(args.onMove).not.toHaveBeenCalled();
  },
};

const detailedCards = (
  <>
    <BoardCard {...detailed} />
    <BoardCard
      {...detailed}
      attachmentCount={1}
      checklist={undefined}
      commentCount={0}
      due="Due Monday"
      labels={["Booking"]}
      title="Send final details"
    />
  </>
);

export const DetailedColumn: BoardColumnStory = {
  ...boardColumnStory,
  args: { ...boardColumnStory.args, children: detailedCards, count: 2, layout: "detailed" },
};

const creating = { onCancelCreate: fn(), onCreateCard: fn() };

export const Creating: BoardColumnStory = {
  ...DetailedColumn,
  args: { ...DetailedColumn.args, ...creating, state: "creating" },
};
export const CreatingEmpty: BoardColumnStory = {
  ...boardColumnStory,
  args: { count: 0, layout: "compact", state: "creating-empty", title: "Backlog", ...creating },
};
export const DropTarget: BoardColumnStory = {
  ...boardColumnStory,
  args: { count: 0, layout: "compact", state: "drop-target", title: "Backlog" },
};

const columnStates = [
  "filled",
  "empty",
  "loading",
  "creating",
  "creating-empty",
  "drop-target",
] as const;
const columnGroups = (
  [
    { cards, count: 2, label: "Standard columns", layout: "standard", title: "Doing" },
    {
      cards: compactCards,
      count: 3,
      label: "Compact columns",
      layout: "compact",
      title: "Backlog",
    },
    {
      cards: detailedCards,
      count: 2,
      label: "Detailed columns",
      layout: "detailed",
      title: "Doing",
    },
  ] as const
).map(
  ({ cards, count, label, layout, title }) =>
    [
      label,
      columnStates.map(
        (state) =>
          [
            state,
            <BoardColumn
              {...boardColumnStory.args}
              {...creating}
              count={state === "filled" || state === "creating" ? count : 0}
              key={state}
              layout={layout}
              state={state}
              title={title}
            >
              {cards}
            </BoardColumn>,
          ] as const,
      ),
    ] as const,
);

export const ColumnStates: BoardColumnStory = {
  ...boardColumnStory,
  play: async ({ canvas }) => {
    const headings = canvas.getAllByRole("heading", { level: 3, name: /^(Doing|Backlog)$/ });
    await expect(headings).toHaveLength(18);
    for (const heading of headings) {
      const divider = heading.closest("header")?.nextElementSibling;
      await expect(divider).toHaveAttribute("data-orientation", "horizontal");
      await expect(divider).toBeVisible();
    }
  },
  render: () => <GroupedVariantGallery groups={columnGroups} />,
};

export const DetailedHover: BoardCardStory = {
  ...DetailedCard,
  args: { ...detailed, state: "hover" },
};
export const DetailedSelected: BoardCardStory = {
  ...DetailedCard,
  args: { ...detailed, state: "selected" },
};
export const Selection: BoardColumnStory = {
  ...InteractiveBoard,
  play: async ({ canvas, userEvent }) => {
    const columns = canvas.getByRole("group", { name: "Board columns" });
    await expect(columns).toHaveStyle({ overflowX: "auto", scrollbarWidth: "none" });
    const button = canvas.getByRole("button", { name: "Confirm Friday booking" });
    button.focus();
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("checkbox", { name: "Send confirmation" }));
    await expect(
      canvas.getByRole("progressbar", { name: "Confirm Friday booking checklist" }),
    ).toHaveAttribute("aria-valuenow", "100");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard("{Tab}");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

const projectColumns = (
  <>
    <BoardColumn count={2} onAddCard={fn()} status="neutral" title="Backlog">
      <BoardCard meta="Due Monday · 1 comment" title="Review calendar filters" />
      <BoardCard meta="No due date" title="Define board permissions" />
    </BoardColumn>
    <BoardColumn count={2} layout="detailed" onAddCard={fn()} status="info" title="Doing">
      {detailedCards}
    </BoardColumn>
    <BoardColumn count={2} onAddCard={fn()} status="success" title="Done">
      <BoardCard meta="Completed · 2 comments" title="Publish new schedule" />
      <BoardCard meta="Completed" title="Update team availability" />
    </BoardColumn>
  </>
);

export const ProjectBoard: BoardColumnStory = {
  ...boardColumnStory,
  render: () => (
    <Board
      className="max-w-[934px]"
      heading={{
        description: "Track work from backlog to done.",
        level: 2,
        title: "Project board",
      }}
    >
      {projectColumns}
    </Board>
  ),
};
export const ColumnsOnly: BoardColumnStory = {
  ...boardColumnStory,
  render: () => (
    <Board className="max-w-[934px]" label="Project board">
      {projectColumns}
    </Board>
  ),
};
