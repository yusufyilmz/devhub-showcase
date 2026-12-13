import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { figmaDesign } from "../../story-helpers/figmaDesign";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ContentTabs } from "./ContentTabs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./index";

const tabsStory = {
  args: { defaultValue: "account" },
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "padded" },
} satisfies Meta<typeof Tabs>;

const meta = {
  component: Tabs,
  parameters: { design: figmaDesign("209:2521") },
  subcomponents: { ContentTabs },
  tags: ["autodocs"],
  title: "UI/Navigation/Tabs",
} satisfies Meta<typeof Tabs>;

export default meta;

type TabsStory = StoryObj<typeof tabsStory & { component: typeof Tabs }>;

function SettingsTabs({
  defaultValue = "account",
  label = "Settings sections",
  orientation = "horizontal",
  variant = "default",
}: {
  defaultValue?: string;
  label?: string;
  orientation?: "horizontal" | "vertical";
  variant?: "default" | "line";
}) {
  return (
    <Tabs
      className="max-w-[20.75rem] data-[orientation=horizontal]:min-h-[6.625rem] data-[orientation=vertical]:min-h-[6.75rem]"
      defaultValue={defaultValue}
      orientation={orientation}
    >
      <TabsList
        aria-label={label}
        className={
          orientation === "vertical"
            ? undefined
            : variant === "line"
              ? "w-[14.6875rem] [&>button]:flex-1"
              : "w-[14.1875rem] [&>button]:flex-1"
        }
        variant={variant}
      >
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger disabled value="billing">
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <h3 className="text-body font-semibold leading-[1.3125rem]">Account settings</h3>
        <p className="mt-xs text-[calc(0.8125rem*var(--text-scale))] leading-[1.1875rem] text-muted-foreground">
          Update your profile and preferences.
        </p>
      </TabsContent>
      <TabsContent value="security">
        <h3 className="text-body font-semibold leading-[1.3125rem]">Security settings</h3>
        <p className="mt-xs text-[calc(0.8125rem*var(--text-scale))] leading-[1.1875rem] text-muted-foreground">
          Manage your password and sign-in.
        </p>
      </TabsContent>
    </Tabs>
  );
}

export const Default: TabsStory = {
  ...tabsStory,
  render: () => <SettingsTabs />,
};

export const SecondTabSelected: TabsStory = {
  ...tabsStory,
  render: () => <SettingsTabs defaultValue="security" />,
};

export const LineVariant: TabsStory = {
  ...tabsStory,
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole("tab", { name: "Account" });
    const second = canvas.getByRole("tab", { name: "Security" });
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(second).toHaveFocus();
    await expect(second).toHaveAttribute("aria-selected", "true");
    const indicator = getComputedStyle(second, "::after");
    const reduced = indicator.getPropertyValue("--motion-scale").trim() === "0";
    const duration = Number.parseFloat(indicator.getPropertyValue("--transition-fast"));
    await expect(indicator.transitionDuration).toBe(reduced ? "0s" : `${duration / 1000}s`);
    await userEvent.keyboard("{ArrowRight}");
    await expect(first).toHaveFocus();
  },
  render: () => <SettingsTabs variant="line" />,
};

export const Vertical: TabsStory = {
  ...tabsStory,
  render: () => <SettingsTabs orientation="vertical" />,
};

export const VerticalLine: TabsStory = {
  ...tabsStory,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Account" }));
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("tab", { name: "Security" })).toHaveFocus();
    await expect(canvas.getByRole("tabpanel", { name: "Security" })).toBeVisible();
    await userEvent.keyboard("{Home}");
  },
  render: () => <SettingsTabs orientation="vertical" variant="line" />,
};

export const LongLabel: TabsStory = {
  ...tabsStory,
  render: () => (
    <Tabs defaultValue="one">
      <TabsList aria-label="Long labels">
        <TabsTrigger value="one">Hesap ayarları ve profil tercihleri</TabsTrigger>
        <TabsTrigger value="two">Güvenlik</TabsTrigger>
      </TabsList>
      <TabsContent value="one">
        <p className="text-sm text-foreground">Profil tercihleri.</p>
      </TabsContent>
      <TabsContent value="two">
        <p className="text-sm text-foreground">Güvenlik ayarları.</p>
      </TabsContent>
    </Tabs>
  ),
};

export const Interaction: TabsStory = {
  ...tabsStory,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const account = canvas.getByRole("tab", { name: "Account" });
    await userEvent.click(account);
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Security" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  },
  render: () => <SettingsTabs />,
};

export const AllVariants: TabsStory = {
  ...tabsStory,
  parameters: { ...tabsStory.parameters, layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Default", <SettingsTabs key="default" label="Default settings" />],
        ["Line", <SettingsTabs key="line" label="Settings with line tabs" variant="line" />],
        [
          "Vertical",
          <SettingsTabs key="vertical" label="Vertical settings" orientation="vertical" />,
        ],
        [
          "Line, vertical",
          <SettingsTabs
            key="line-vertical"
            label="Vertical settings with line tabs"
            orientation="vertical"
            variant="line"
          />,
        ],
        [
          "Second tab selected",
          <SettingsTabs
            defaultValue="security"
            key="second-tab-selected"
            label="Security settings"
          />,
        ],
        [
          "Line, security",
          <SettingsTabs defaultValue="security" key="line-security" variant="line" />,
        ],
        [
          "Vertical, security",
          <SettingsTabs defaultValue="security" key="vertical-security" orientation="vertical" />,
        ],
        [
          "Vertical line, security",
          <SettingsTabs
            defaultValue="security"
            key="vertical-line-security"
            orientation="vertical"
            variant="line"
          />,
        ],
      ]}
    />
  ),
};

const items = [
  {
    content:
      "Understand the people you are designing for, test the important assumptions and agree what to build next.",
    description: "Make a confident start.",
    heading: "Design research",
    id: "research",
    title: "Research",
  },
  {
    content:
      "Explore clear flows and useful interfaces, then refine the details your team needs to implement them.",
    description: "Turn a direction into an experience.",
    heading: "Product design",
    id: "product",
    title: "Product",
  },
  {
    content:
      "Build reusable components, document meaningful patterns and make the next product decision easier.",
    description: "Keep the experience coherent.",
    heading: "Design systems",
    id: "systems",
    title: "Systems",
  },
];

const contentTabsStory = {
  args: {
    defaultSelectedId: "research",
    items,
    label: "Work areas",
  },
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-[1080px]">
      <ContentTabs {...args} />
    </div>
  ),
} satisfies Meta<typeof ContentTabs>;

type ContentTabsStory = StoryObj<typeof contentTabsStory & { component: typeof ContentTabs }>;

export const ContentTabsDefault: ContentTabsStory = {
  ...contentTabsStory,
  parameters: { ...contentTabsStory.parameters, design: figmaDesign("2542:1797") },
};

export const ContentTabsSecondSelected: ContentTabsStory = {
  ...contentTabsStory,
  args: { ...contentTabsStory.args, defaultSelectedId: "product" },
  parameters: { ...contentTabsStory.parameters, design: figmaDesign("2542:1815") },
};

export const ContentTabsNarrow: ContentTabsStory = {
  ...contentTabsStory,
  parameters: { ...contentTabsStory.parameters, design: figmaDesign("2542:1851") },
  render: (args) => (
    <div className="max-w-[327px]">
      <ContentTabs {...args} />
    </div>
  ),
};

export const ContentTabsSystemsSelected: ContentTabsStory = {
  ...contentTabsStory,
  args: { ...contentTabsStory.args, defaultSelectedId: "systems" },
  parameters: { ...contentTabsStory.parameters, design: figmaDesign("2542:1833") },
};

export const ContentTabsAllVariants: ContentTabsStory = {
  ...contentTabsStory,
  render: (args) => (
    <VariantGallery
      variants={(["Wide", "Narrow"] as const).flatMap((layout) =>
        items.map(
          ({ id, title }) =>
            [
              `${layout} · ${title}`,
              <ContentTabs
                {...args}
                className={layout === "Wide" ? "max-w-[1080px]" : "max-w-[327px]"}
                defaultSelectedId={id}
                key={`${layout} · ${title}`}
                label={`Work areas, ${layout}, ${title}`}
              />,
            ] as const,
        ),
      )}
      wide
    />
  ),
};

export const ContentTabsDisabledMiddle: ContentTabsStory = {
  ...contentTabsStory,
  args: {
    ...contentTabsStory.args,
    items: items.map((item) => ({ ...item, disabled: item.id === "product" })),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Research" }));
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(canvas.getByRole("tabpanel", { name: "Systems" })).toBeVisible());
  },
};
