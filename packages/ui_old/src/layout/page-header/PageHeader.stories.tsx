import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../core/breadcrumb";
import { PageHeader } from "./PageHeader";

function Example({
  width = 560,
  title = "Your studio",
  subtitle = "A place for your next chapter.",
}: {
  width?: number;
  title?: string;
  subtitle?: string;
}) {
  return (
    <div style={{ maxWidth: width, padding: 24, width: "100%" }}>
      <PageHeader subtitle={subtitle} title={title} />
    </div>
  );
}
const meta = {
  component: Example,
  tags: ["autodocs"],
  title: "UI Old/Layout/Page Header",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Narrow: Story = { args: { width: 320 } };
export const Wide: Story = { args: { width: 960 } };

export const LongTitle: Story = {
  args: {
    subtitle:
      "Manage who can find your portfolio and what information appears in each published version.",
    title: "Workspace settings and publication preferences",
    width: 320,
  },
};

function ProjectHeader({
  showHeading = true,
  width = 900,
}: {
  showHeading?: boolean;
  width?: number;
}) {
  return (
    <div style={{ maxWidth: width, width: "100%" }}>
      <PageHeader
        actions={
          <>
            <Button variant="outline">Settings</Button>
            <Button>New project</Button>
          </>
        }
        breadcrumb={
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/workspace">Workspace</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Projects</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        heading={
          showHeading
            ? {
                description: "Manage and organize your projects in one place.",
                eyebrow: "WORKSPACE",
                level: 1,
                title: "My projects",
              }
            : undefined
        }
        variant="composition"
      />
    </div>
  );
}

export const Composition: Story = { render: () => <ProjectHeader /> };
export const CompositionNarrow: Story = { render: () => <ProjectHeader width={343} /> };
export const WithoutHeading: Story = { render: () => <ProjectHeader showHeading={false} /> };
