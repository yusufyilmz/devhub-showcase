import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

import { createSectionCatalog } from "../../catalog/sections/catalog";
import { ServiceDetailsField, ServiceLayoutFields } from "./ServiceLayoutFields";

function serviceGroup() {
  const group = createSectionCatalog([]).find(({ kind }) => kind === "Service packages")?.draft
    ?.document.content[0];
  if (group?.kind !== "group") throw new Error("Missing services");
  return group;
}

const meta = {
  args: { group: serviceGroup(), onChange: fn() },
  component: ServiceLayoutFields,
  render: function Editor(args) {
    const [current, setCurrent] = useState(args.group);
    const group = structuredClone(current);
    const first = group.children[0];
    return (
      <div className="grid w-full max-w-xs gap-sm">
        <ServiceLayoutFields
          group={group}
          onChange={(collection) => {
            setCurrent({ ...group, collection });
            args.onChange(collection);
          }}
        />
        {first?.kind === "service" && (
          <ServiceDetailsField node={first} refresh={() => setCurrent(group)} />
        )}
      </div>
    );
  },
  title: "PageForge/Section Builder/Service Layout Fields",
} satisfies Meta<typeof ServiceLayoutFields>;
export default meta;

export const PackageDetails: StoryObj<typeof meta> = {
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const details = canvas.getByRole("textbox", { name: /Included features/ });
    await userEvent.type(details, "{End}{Enter}Source files");
    await userEvent.click(canvas.getByRole("combobox", { name: "Service layout" }));
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole("option", { name: "Cards" }),
    );
    await expect(args.onChange).toHaveBeenCalledWith(undefined);
    await expect(details).toHaveValue(
      "Run sheet\nSupplier contact\nOne lead on site\nSource files",
    );
  },
};
