import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../../../actions/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../collections/accordion";
import { Media } from "../../../displays/media";
import { Flex } from "../../../layout/flex";
import { Paper } from "../../../layout/paper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../navigation/tabs";
import { CollectionGrid } from "../collection-grid";
import { SectionBackground } from "../section-background";
import { SectionContent } from "../section-content";
import { SectionFooter } from "../section-footer";
import { SectionHeading } from "../section-heading";
import { LayoutSurfacePatterns, ResponsiveLayoutReview } from "./LayoutReview.fixtures";
import { Section } from "./Section";

const meta = {
  args: {
    children: (
      <p className="m-0 text-base text-foreground">
        Fictional case studies in research, identity and publishing.
      </p>
    ),
    layout: "contained",
  },
  component: Section,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Section",
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-lg bg-muted">
      {(["contained", "compact", "reading", "bleed", "custom"] as const).map((layout) => (
        <Section className="bg-background" key={layout} layout={layout}>
          <p className="m-0 text-sm text-muted-foreground">Layout: {layout}</p>
        </Section>
      ))}
    </div>
  ),
};

export const WithHeaderAndFooter: Story = {
  args: {
    "aria-labelledby": "selected-work-heading",
    footer: (
      <SectionFooter
        actions={<Button variant="outline">Get in touch</Button>}
        supportingText="Have something in mind?"
      />
    ),
    header: (
      <SectionHeading
        description="Projects that made things clearer."
        id="selected-work-heading"
        level={2}
        title="Selected work"
      />
    ),
  },
};

export const ComposedSection: Story = {
  parameters: {
    chromatic: { viewports: [390, 1440] },
    docs: {
      description: {
        story:
          "Section provides the layout and slots. Media fills the cover slot. SectionContent holds the shared Tabs, Accordion, CollectionGrid and Flex components.",
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    const section = within(canvas.getByRole("region", { name: "Design services" }));
    await expect(
      section.getByRole("img", { name: "Illustrated research field notes" }),
    ).toBeVisible();
    const services = section.getByRole("tab", { name: "Services" });
    services.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(section.getByRole("tab", { name: "Process" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const research = section.getByRole("button", { name: "Research" });
    research.focus();
    await userEvent.keyboard("{Enter}");
    await expect(research).toHaveAttribute("aria-expanded", "true");
    await expect(
      section.getByText("We interview customers and test the main flows."),
    ).toBeVisible();
    await userEvent.keyboard("{Enter}");
    await expect(research).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(services);
    await expect(section.getByRole("heading", { name: "Product design" })).toBeVisible();
  },
  render: () => (
    <Section
      aria-labelledby="design-services-heading"
      background={<SectionBackground className="h-full" surface="muted" />}
      cover={
        <Media
          caption="Field notes from a design research project"
          imageUrl="/masonry/field-notes.svg"
          title="Illustrated research field notes"
        />
      }
      footer={<SectionFooter supportingText="Each project starts with a discovery session." />}
      header={<SectionHeading id="design-services-heading" level={2} title="Design services" />}
    >
      <SectionContent>
        <Tabs defaultValue="services">
          <TabsList aria-label="Design services information" variant="line">
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="process">Process</TabsTrigger>
          </TabsList>
          <TabsContent value="services">
            <CollectionGrid columns={2}>
              <Paper title="Product design" titleLevel={3}>
                <Flex gap="sm" wrap>
                  <span>Flows</span>
                  <span>Prototypes</span>
                </Flex>
              </Paper>
              <Paper title="Design systems" titleLevel={3}>
                <Flex gap="sm" wrap>
                  <span>Tokens</span>
                  <span>Components</span>
                </Flex>
              </Paper>
            </CollectionGrid>
          </TabsContent>
          <TabsContent value="process">
            <Accordion collapsible type="single">
              <AccordionItem value="research">
                <AccordionTrigger>Research</AccordionTrigger>
                <AccordionContent>We interview customers and test the main flows.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="delivery">
                <AccordionTrigger>Delivery</AccordionTrigger>
                <AccordionContent>
                  We hand over tested components and usage guides.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>
        </Tabs>
      </SectionContent>
    </Section>
  ),
};

export const ResponsiveReview: Story = {
  parameters: { chromatic: { viewports: [390, 1440] } },
  play: async ({ canvas, userEvent }) => {
    const preview = within(canvas.getByRole("region", { name: "Wide website preview" }));
    const phone = preview.getByRole("button", { name: "Phone" });
    await expect(phone).toHaveAttribute("aria-pressed", "true");
    const desktop = preview.getByRole("button", { name: "Desktop" });
    await userEvent.click(desktop);
    await expect(desktop).toHaveAttribute("aria-pressed", "true");
    const appearance = within(preview.getByRole("group", { name: "Website appearance" }));
    const dark = appearance.getByRole("button", { name: "Dark" });
    await userEvent.click(dark);
    await expect(dark).toHaveAttribute("aria-pressed", "true");
    await expect(desktop).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(appearance.getByRole("button", { name: "Light" }));
    await userEvent.click(phone);
  },
  render: () => <ResponsiveLayoutReview />,
};

export const SurfacePatterns: Story = {
  play: async ({ canvas, userEvent }) => {
    const viewport = canvas.getByRole("region", { name: "Copper · Light settings" });
    viewport.focus();
    await expect(viewport).toHaveFocus();
    await userEvent.keyboard("{End}");
    // Synthetic key events do not scroll natively, so move the viewport directly.
    if (viewport.scrollTop === 0) viewport.scrollTop = viewport.scrollHeight;
    await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
    await userEvent.click(
      canvas.getByRole("button", { name: "Return Copper · Light settings to top" }),
    );
    await expect(viewport.scrollTop).toBe(0);
    for (const [direction, key] of [
      ["horizontally", "{ArrowRight}"],
      ["vertically", "{ArrowDown}"],
    ] as const) {
      const handle = canvas.getByRole("separator", { name: `Resize Copper · Light ${direction}` });
      handle.focus();
      await expect(handle).toHaveFocus();
      const before = handle.getAttribute("aria-valuenow");
      await userEvent.keyboard(key);
      await expect(handle).not.toHaveAttribute("aria-valuenow", before);
    }
  },
  render: () => <LayoutSurfacePatterns />,
};

export const Landing: Story = { args: { layout: "landing" } };
