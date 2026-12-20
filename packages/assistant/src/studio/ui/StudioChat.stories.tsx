import type { ComponentProps } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, mocked, waitFor } from "storybook/test";

import type { AssistantActions } from "@internal/runtime/studio";
import { profile, validateProfile } from "@internal/types";

import { StudioChat } from "./StudioChat";

const initial = {
  id: "story-owner",
  profile: validateProfile(profile),
  revision: 1,
  updatedAt: "2026-01-01",
  username: "alex",
};
const meta = {
  args: {
    assistantActions: {
      interviewPrep: fn<AssistantActions["interviewPrep"]>(),
      propose: fn<AssistantActions["propose"]>(async () => ({
        ok: true as const,
        proposal: {
          changes: [
            {
              field: "title",
              reason: "Clarify the role",
              value: JSON.stringify("Frontend engineer"),
            },
          ],
          summary: "A clearer title",
        },
        revision: 1,
      })),
      status: fn<AssistantActions["status"]>(async () => ({
        enabled: true,
        limit: 10,
        ok: true as const,
        usage: 0,
      })),
    },
    initial,
    saveProfile: fn<ComponentProps<typeof StudioChat>["saveProfile"]>(async (_managed, input) => ({
      ok: true as const,
      snapshot: { ...initial, profile: input.profile, revision: 2 },
    })),
  },
  component: StudioChat,
  id: "assistant-src-studio-ui-studiochat",
  parameters: { layout: "fullscreen", pageCanvas: true },
} satisfies Meta<typeof StudioChat>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Welcome: Story = {};
export const OwnerThread: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1021-4913",
    },
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox");
    await waitFor(() => expect(input).toBeEnabled());
    await userEvent.type(input, "Clarify my title{Enter}");
    await canvas.findByRole("heading", { name: "Review proposed changes" });
    await expect(canvas.getByRole("log")).toHaveTextContent("A clearer title");
    mocked(args.assistantActions.propose).mockReturnValueOnce(new Promise(() => {}));
    await userEvent.type(input, "Can we make it shorter?{Enter}");
    await expect(await canvas.findByRole("status")).toHaveTextContent("Assistant is typing");
    await expect(canvas.getByText("Private Studio")).toBeVisible();
    await expect(canvas.getByText("You review every change before it is saved.")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Stop generating" })).toBeEnabled();
    await expect(args.saveProfile).not.toHaveBeenCalled();
  },
};
export const OwnerThreadPhone: Story = {
  ...OwnerThread,
  globals: { mode: "dark", viewport: { isRotated: false, value: "phone" } },
};
export const ReviewAndSave: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await waitFor(() => expect(canvas.getByRole("textbox")).toBeEnabled());
    await userEvent.type(canvas.getByRole("textbox"), "Clarify my title{Enter}");
    await userEvent.click(
      await canvas.findByRole("button", { name: "Accept all proposed changes" }),
    );
    await userEvent.click(canvas.getByRole("button", { name: "Apply selected changes to draft" }));
    await expect(args.saveProfile).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", { name: "Save draft" }));
    await waitFor(() => expect(args.saveProfile).toHaveBeenCalledOnce());
    await expect(await canvas.findByText(/Saved privately/)).toBeVisible();
  },
};

export const Free: Story = {
  args: {
    assistantActions: {
      ...meta.args.assistantActions,
      question: async () => ({
        ok: true,
        remaining: 0,
        text: "Choose Sites in Studio, then select your site and add a page.",
      }),
      status: async () => ({ enabled: false, freeRemaining: 1, limit: 0, ok: true, usage: 0 }),
    },
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2379-3911",
    },
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText(/1 question left today/);
    await userEvent.type(canvas.getByRole("textbox"), "How can I add a page?{Enter}");
    await expect(await canvas.findByText(/0 questions left today/)).toBeVisible();
  },
};
export const ConfirmDeletion: Story = {
  args: {
    assistantActions: {
      ...meta.args.assistantActions,
      edit: async () => ({
        destructive: true,
        kind: "preview",
        summary: "Studio · alex/work · Archive Work and its 2 sections (Intro, Projects)",
        ticket: "demo",
      }),
    },
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2379-4073",
    },
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(canvas.getByRole("textbox")).toBeEnabled());
    await userEvent.type(canvas.getByRole("textbox"), "Delete page alex/work{Enter}");
    await expect(await canvas.findByRole("button", { name: "Confirm deletion" })).toBeVisible();
  },
};

export const DesignSavedBeforeConfirmation: Story = {
  args: {
    assistantActions: {
      ...meta.args.assistantActions,
      edit: async ({ confirm }) =>
        confirm
          ? { kind: "denied" }
          : {
              destructive: false,
              kind: "preview",
              summary: "Studio · alex/work · Add text section “Intro” at the end of Main",
              ticket: "demo",
            },
    },
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox");
    const message = "Add section alex/work titled Intro";
    await waitFor(() => expect(input).toBeEnabled());
    await userEvent.type(input, `${message}{Enter}`);
    await userEvent.click(await canvas.findByRole("button", { name: "Apply change" }));
    await expect(await canvas.findByText(/Send the command again to review/)).toBeVisible();
    await expect(input).toHaveValue(message);
    await expect(canvas.queryByRole("button", { name: "Apply change" })).not.toBeInTheDocument();
    await expect(args.saveProfile).not.toHaveBeenCalled();
  },
};

export const SavedDesignEdit: Story = {
  args: {
    assistantActions: {
      ...meta.args.assistantActions,
      edit: async ({ confirm }) => {
        const summary = "Studio · alex/work · Add text section “Intro” at the end of the page";
        return confirm
          ? { kind: "applied", summary }
          : { destructive: false, kind: "preview", summary, ticket: "saved-design" };
      },
    },
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2379-4106",
    },
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox");
    await waitFor(() => expect(input).toBeEnabled());
    await userEvent.type(input, "Add section alex/work titled Intro{Enter}");
    await expect(await canvas.findByText(/at the end of the page/)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Apply change" }));
    await expect(await canvas.findByText(/Changes saved/)).toBeVisible();
    await expect(args.saveProfile).not.toHaveBeenCalled();
  },
};
