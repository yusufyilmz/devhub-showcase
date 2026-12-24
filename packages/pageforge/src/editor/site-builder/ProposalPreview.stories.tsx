import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { id } from "../../__mocks__/fixtures";
import { instantiatePageForgeTemplate } from "../../catalog/templates/templates";
import { ProposalPreview } from "./ProposalPreview";

const meta = { component: ProposalPreview } satisfies Meta<typeof ProposalPreview>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SectionChange: Story = {
  args: {
    proposal: {
      before: { body: "By appointment", kind: "text", schemaVersion: 1 },
      kind: "section",
      missingFacts: ["Opening hours"],
      section: { body: "Open every weekday", kind: "text", schemaVersion: 1 },
      summary: "Clarify studio availability",
      target: { expectedRevision: 1, pageId: id(1), placementId: id(2), siteId: id(3) },
    },
  },
};

export const SiteDraft: Story = {
  args: {
    proposal: {
      draft: instantiatePageForgeTemplate({
        choices: ["intro"],
        home: "intro",
        key: "portfolio@1",
        title: "Green studio",
      }),
      kind: "site",
      missingFacts: [],
      summary: "Introduce the studio",
    },
  },
  play: async ({ canvas, userEvent }) => {
    const page = canvas.getByRole("group");
    await expect(page).toHaveAttribute("open");
    await userEvent.click(canvas.getByText(/ · /, { selector: "summary" }));
    await expect(page).not.toHaveAttribute("open");
  },
};
