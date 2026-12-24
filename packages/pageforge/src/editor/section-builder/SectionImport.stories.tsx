import styles from "../shared/builder-dock.module.css";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { ComposedSection } from "../../renderer/ComposedSection";
import { SectionImport } from "./SectionImport";

const meta = {
  args: {
    assets: [],
    onAdd: fn(),
    onCancel: fn(),
    preview: (section) => (
      <div aria-hidden="true" data-sample="" inert>
        <ComposedSection
          assetUrl={() => "/masonry/field-notes.svg"}
          hrefForPage={() => undefined}
          section={section}
          width="contained"
        />
      </div>
    ),
  },
  component: SectionImport,
  render: (args) => (
    <div className={styles.tools}>
      <div className="w-full max-w-xs">
        <SectionImport {...args} />
      </div>
    </div>
  ),
  title: "PageForge/Section Builder/Section Import",
} satisfies Meta<typeof SectionImport>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ShopPreview: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Shop example" }));
    await userEvent.click(canvas.getByRole("button", { name: "Preview import" }));
    await expect(canvas.getByText("https://your-shop.example/checkout/bowl")).toBeVisible();
    await expect(canvas.getByText("€28")).toBeVisible();
    await expect(args.onAdd).not.toHaveBeenCalled();
    await expect(canvas.getByRole("button", { name: "Add imported section" })).toBeDisabled();
    const source = canvas.getByRole<HTMLTextAreaElement>("textbox", { name: "Section JSON" });
    const data = source.value.replaceAll("your-shop.example", "ceramics.example");
    await userEvent.clear(source);
    await userEvent.paste(data);
    await userEvent.click(canvas.getByRole("button", { name: "Preview import" }));
    await expect(canvas.getByText("https://ceramics.example/checkout/bowl")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Add imported section" }));
    await expect(args.onAdd).toHaveBeenCalledWith(
      expect.objectContaining({
        document: expect.objectContaining({ preset: { key: "collection-grid", version: 1 } }),
      }),
    );
  },
};

export const EventPreview: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Event example" }));
    await userEvent.click(canvas.getByRole("button", { name: "Preview import" }));
    await expect(canvas.getByText("Anna Cruz")).toBeVisible();
    await expect(canvas.getByText("https://your-organizer.example/workshop")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Add imported section" })).toBeDisabled();
    const source = canvas.getByRole<HTMLTextAreaElement>("textbox", { name: "Section JSON" });
    const data = JSON.parse(source.value);
    data.registration = { ...data.registration, open: false, status: "Closed" };
    await userEvent.clear(source);
    await userEvent.paste(JSON.stringify(data));
    await userEvent.click(canvas.getByRole("button", { name: "Preview import" }));
    await expect(canvas.getByText("Closed")).toBeVisible();
    await expect(canvas.queryByText("Reserve a place")).toBeNull();
    await expect(canvas.getByRole("button", { name: "Add imported section" })).toBeEnabled();
  },
};

export const RejectedImage: Story = {
  args: {
    assets: [
      {
        bytes: 190,
        id: "10000000-0000-4000-8000-000000000002",
        label: "Approved bowl image",
        status: "approved",
      },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Supported fields and image IDs"));
    await expect(canvas.getByText("10000000-0000-4000-8000-000000000002")).toBeVisible();
    await userEvent.click(canvas.getByRole("textbox", { name: "Section JSON" }));
    await userEvent.paste(
      JSON.stringify({
        items: [
          {
            id: "bowl",
            image: { alt: "Clay bowl", src: "https://shop.example/bowl.jpg" },
            title: "Bowl",
          },
        ],
        layout: "editorial",
      }),
    );
    await userEvent.click(canvas.getByRole("button", { name: "Preview import" }));
    await expect(canvas.getByRole("alert")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Add imported section" })).toBeNull();
    await expect(args.onAdd).not.toHaveBeenCalled();
  },
};
