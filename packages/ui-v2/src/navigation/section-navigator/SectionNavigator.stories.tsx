import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionNavigatorItem } from "../section-navigator-item";
import { SectionNavigator } from "./SectionNavigator";

const meta = {
  args: { description: "Explore selected work and case studies.", title: "Projects" },
  component: SectionNavigator,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Section Navigator",
} satisfies Meta<typeof SectionNavigator>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = (
  <>
    <SectionNavigatorItem href="#projects" state="active">
      Projects
    </SectionNavigatorItem>
    <SectionNavigatorItem href="#case-studies">Case studies</SectionNavigatorItem>
    <SectionNavigatorItem href="#contact">Contact</SectionNavigatorItem>
  </>
);

export const Default: Story = { args: { children: items } };

export const Preview: Story = { args: { children: items, state: "preview" } };
