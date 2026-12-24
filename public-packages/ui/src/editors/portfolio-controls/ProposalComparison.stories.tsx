import type { Meta, StoryObj } from "@storybook/react-vite";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { ProposalComparison } from "./ProposalComparison";

const meta = {
  args: { after: "Frontend engineer", before: "Software developer" },
  component: ProposalComparison,
  title: "UI/Editors/Portfolio Controls/Proposal Comparison",
} satisfies Meta<typeof ProposalComparison>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Collections: StoryObj<typeof meta> = {
  args: { after: [{ name: "Selected work", public: false }], before: [] },
};

export const AllVariants: StoryObj<typeof meta> = {
  render: () => <StoryGallery stories={{ Collections, Default, default: meta }} />,
};
