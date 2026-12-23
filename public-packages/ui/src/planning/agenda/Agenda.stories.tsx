import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { Agenda } from "./Agenda";
import { AgendaEntry as AgendaEntryComponent } from "./AgendaEntry";
import { EventList } from "./EventList";

const meta = {
  component: Agenda,
  parameters: { layout: "padded" },
  subcomponents: { EventList, SchedulingAgendaEntry: AgendaEntryComponent },
  tags: ["autodocs"],
  title: "UI/Planning/Agenda",
} satisfies Meta<typeof Agenda>;

export default meta;

const agendaStory = {
  args: {
    date: "Wednesday, 9 December",
    entries: [
      {
        completable: false,
        detail: "Project Atlas · Studio",
        id: "1",
        time: "09:00",
        title: "Design review",
      },
      {
        completable: false,
        detail: "Next sprint · Studio",
        id: "2",
        time: "11:00",
        title: "Project planning",
      },
      {
        completable: false,
        detail: "Product explorations",
        id: "3",
        time: "14:00",
        title: "Focus time",
      },
      {
        detail: "Shared with the team",
        id: "4",
        state: "completed",
        time: "16:00",
        title: "Send project notes",
      },
      { detail: "Release checklist", id: "5", time: "Anytime", title: "Prepare release" },
    ],
    onNewEvent: () => {},
    onOpenEntry: () => {},
    onViewCalendar: () => {},
    timezone: "Europe/Madrid",
    title: "Agenda",
  },
} satisfies Meta<typeof Agenda>;

type AgendaStory = StoryObj<typeof agendaStory & { component: typeof Agenda }>;

export const Default: AgendaStory = { ...agendaStory };
export const Compact: AgendaStory = {
  ...agendaStory,
  args: { ...agendaStory.args, layout: "compact" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};
export const Empty: AgendaStory = { ...agendaStory, args: { ...agendaStory.args, entries: [] } };

const agendaEntryStates = [
  "pending",
  "completed",
  "read-only",
  "busy",
  "skipped",
  "focus",
] as const;

const agendaEntryStory = {
  args: {
    detail: "Project Atlas · Studio",
    onOpen: fn(),
    showCompletion: true,
    showDetail: true,
    state: "pending",
    time: "09:00",
    title: "Design review",
  },
  argTypes: {
    state: { control: "select", options: agendaEntryStates },
  },
  render: (args) => <AgendaEntryComponent {...args} />,
} satisfies Meta<typeof AgendaEntryComponent>;

type AgendaEntryStory = StoryObj<
  typeof agendaEntryStory & { component: typeof AgendaEntryComponent }
>;

export const AgendaEntry: AgendaEntryStory = { ...agendaEntryStory };

export const AgendaEntryVariants: AgendaEntryStory = {
  ...agendaEntryStory,
  render: (args) => (
    <div className="flex w-[560px] max-w-full flex-col gap-xs">
      {agendaEntryStates.map((state) => (
        <AgendaEntryComponent key={state} {...args} state={state} stateLabel={state} />
      ))}
    </div>
  ),
};

const eventListStory = {
  args: {
    description: "Public fields: title, date, time and venue. Times are shown in Europe/Madrid.",
    events: [
      {
        date: "Thu 10",
        id: "supper",
        time: "19:30",
        title: "Seasonal supper",
        venue: "Olive Kitchen",
      },
      {
        date: "Sat 12",
        id: "market",
        time: "10:00",
        title: "Market morning",
        venue: "Mercat de Sant Antoni",
      },
      {
        date: "Tue 15",
        id: "tasting",
        time: "20:00",
        title: "Winter menu tasting",
        venue: "Olive Kitchen",
      },
    ],
    title: "Events on this page",
  },
  render: (args) => <EventList {...args} />,
} satisfies Meta<typeof EventList>;

type EventListStory = StoryObj<typeof eventListStory & { component: typeof EventList }>;

export const EventsOnThisPage: EventListStory = {
  ...eventListStory,
  args: { ...eventListStory.args, className: "max-w-[884px] md:min-h-[412px]" },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.getByText("10:00 · Mercat de Sant Antoni")).toBeVisible();
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};
export const EventListEmpty: EventListStory = {
  ...eventListStory,
  args: { ...eventListStory.args, events: [] },
};

export const AllVariants: StoryObj = {
  render: () => (
    <StoryGallery
      stories={{
        AgendaEntry,
        AgendaEntryVariants,
        Compact,
        Default,
        default: meta,
        Empty,
        EventListEmpty,
      }}
      wide
    />
  ),
};
