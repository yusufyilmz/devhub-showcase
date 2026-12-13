import type { Meta, StoryObj } from "@storybook/react-vite";
import { SlidersHorizontal } from "lucide-react";
import { expect } from "storybook/test";

import { StudioButton } from "../../actions/studio-button";
import { SidebarProvider, SidebarTrigger } from "../../core/sidebar";
import { SiteHeader } from "./SiteHeader";

const meta = {
  component: SiteHeader,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=952-19827",
    },
  },
  title: "UI Old/Navigation/Header/Site Header",
} satisfies Meta<typeof SiteHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ApprovedWidths: Story = {
  args: { title: "Documents" },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("link", { name: "Filter" })).toHaveLength(2);
    await expect(canvas.getAllByRole("link", { name: "New document" })).toHaveLength(2);
  },
  render: ({ title }) => (
    <SidebarProvider className="min-h-0 flex-col gap-md">
      {[1000, 360].map((width) => (
        <SiteHeader
          actions={
            <>
              <StudioButton asChild variant="outline">
                <a href="#filter">
                  <SlidersHorizontal aria-hidden="true" />
                  Filter
                </a>
              </StudioButton>
              <StudioButton asChild>
                <a href="#new">New document</a>
              </StudioButton>
            </>
          }
          className={width === 360 ? "w-[360px] max-w-full" : "w-[1000px] max-w-full"}
          key={width}
          sidebarTrigger={<SidebarTrigger />}
          title={title}
        />
      ))}
    </SidebarProvider>
  ),
};
