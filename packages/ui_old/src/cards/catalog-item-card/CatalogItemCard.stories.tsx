import type { Meta, StoryObj } from "@storybook/react-vite";
import { CalendarDays, FileText, ImageIcon, Layers3, Utensils } from "lucide-react";

import { CatalogItemCard } from "./CatalogItemCard";
import type { CatalogItemCardProps } from "./types";

const meta = {
  args: {
    kind: "template",
    metadata: "Hospitality · Website",
    primaryAction: { href: "#use-template", label: "Use template" },
    secondaryAction: { href: "#preview", label: "View preview" },
    status: "Ready",
    summary: "Restaurant website · 3 pages",
    title: "Olive & Ember",
  },
  component: CatalogItemCard,
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
  title: "UI Old/Cards/Catalog Item Card",
} satisfies Meta<typeof CatalogItemCard>;

export default meta;
type Story = StoryObj<typeof meta>;

function TemplatePreview() {
  return (
    <div className="grid min-h-[11.5rem] gap-md rounded-lg border border-border bg-card p-md text-card-foreground">
      <div className="flex flex-wrap items-center justify-between gap-s text-sm">
        <span className="font-semibold">my space.</span>
        <span className="font-mono text-xs text-muted-foreground uppercase">Home　About</span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <div className="min-w-0 space-y-xs">
          <p className="font-mono text-xs text-primary">YOUR SITE</p>
          <p className="font-semibold">Build your world</p>
          <p className="text-xs text-muted-foreground">Tell your story in your own style</p>
        </div>
        <div className="grid min-w-24 gap-s rounded-md bg-muted p-sm text-xs">
          <ImageIcon aria-hidden="true" className="size-5 text-primary" />
          Landing
        </div>
      </div>
      <div aria-hidden="true" className="h-[3px] w-[90px] rounded-full bg-primary" />
    </div>
  );
}

function catalogStory(state: CatalogItemCardProps["state"]): Story {
  return {
    args: { state, status: state === "default" ? "Ready" : undefined },
    render: (args) => (
      <div className="grid min-h-screen place-items-center p-lg">
        <CatalogItemCard {...args} className="max-w-[360px]" preview={<TemplatePreview />} />
      </div>
    ),
  };
}

export const Default: Story = catalogStory("default");
export const Selected: Story = catalogStory("selected");
export const Unavailable: Story = {
  ...catalogStory("unavailable"),
  args: {
    primaryAction: { href: "#use-template", label: "Unavailable" },
    state: "unavailable",
    status: "Unavailable",
  },
};

const previews = {
  app: { Icon: CalendarDays, title: "Weekly planner" },
  content: { Icon: FileText, title: "Editorial journal" },
  page: { Icon: Layers3, title: "Selected work" },
  template: { Icon: Utensils, title: "Restaurant menu" },
};

export const ApprovedVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-md p-md">
      {(["template", "page", "app", "content"] as const).flatMap((kind) =>
        (["default", "selected", "unavailable"] as const).map((state) => {
          const { Icon, title } = previews[kind];
          return (
            <CatalogItemCard
              {...args}
              className="w-[320px] max-w-full p-[19px]"
              key={`${kind}-${state}`}
              kind={kind}
              preview={
                <div className="grid aspect-video place-content-center justify-items-center gap-sm rounded-md border bg-muted text-sm">
                  <Icon aria-hidden="true" className="size-6" />
                  <p>{title}</p>
                </div>
              }
              state={state}
              status={undefined}
              title={title}
            />
          );
        }),
      )}
    </div>
  ),
};
