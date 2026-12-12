import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import register from "../../../../docs/designs/ui-migration-register.csv?raw";
import { GuidePage, guideParameters, StoryLink } from "../guide/guide";
import {
  readMigrationRegister,
  registerList,
  storybookVariants,
} from "../guide/migration-register";
import { figmaNode } from "../links";

const families = readMigrationRegister(register).filter((row) =>
  [
    "Design Library",
    "Editors & Customizers",
    "Socials",
    "Chat & AI",
    "Scheduling & Planning",
  ].includes(row.figma_category),
);
const categories = Array.from(new Set(families.map((row) => row.figma_category)));
const linkStyle = "text-primary underline underline-offset-4";

function Catalogue() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const search = query
    .trim()
    .toLowerCase()
    .replace(/^(\d+)-(\d+)$/, "$1:$2");
  const matches = families.filter(
    (row) =>
      (!category || category === row.figma_category) &&
      [
        row.family,
        row.group,
        row.export,
        row.figma_nodes,
        row.story_ids,
        row.source,
        row.variants,
      ].some((value) => value.toLowerCase().includes(search)),
  );
  return (
    <GuidePage
      description="Find a component by name, React import, Figma node ID, or Storybook ID."
      figma="1840:903"
      title="Component catalogue"
    >
      <div className="grid gap-md sm:grid-cols-2">
        <label className="grid gap-xs text-sm">
          Search components
          <input
            className="rounded-md border bg-background px-sm py-xs"
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            value={query}
          />
        </label>
        <label className="grid gap-xs text-sm">
          Category
          <select
            className="rounded-md border bg-background px-sm py-xs"
            onChange={(event) => setCategory(event.target.value)}
            value={category}
          >
            <option value="">All categories</option>
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <section aria-label="Component results" className="grid gap-sm">
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {matches.length} {matches.length === 1 ? "family" : "families"}
        </p>
        {matches.map((row) => {
          const variants = storybookVariants(row.storybook_variants);
          return (
            <details className="min-w-0 border-b pb-sm" key={`${row.figma_nodes}/${row.family}`}>
              <summary className="cursor-pointer rounded-sm py-xs font-medium">
                {row.family} <span className="text-sm text-muted-foreground">· {row.group}</span>
              </summary>
              <div className="grid gap-sm py-xs text-sm [overflow-wrap:anywhere]">
                <div className="flex flex-wrap gap-md">
                  {row.figma && (
                    <a className={linkStyle} href={row.figma} rel="noreferrer" target="_blank">
                      Figma master
                    </a>
                  )}
                  {row.export && <code>{row.export}</code>}
                </div>
                {row.story_ids ? (
                  <ul
                    aria-label="Stories"
                    className="flex flex-wrap gap-x-(--spacing-md) gap-y-(--spacing-xs)"
                  >
                    {registerList(row.story_ids).map((id) => (
                      <li key={id}>
                        <StoryLink id={id}>{id.split("--").at(-1)?.replaceAll("-", " ")}</StoryLink>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>{row.storybook_gap || "No indexed story recorded."}</p>
                )}
                {row.story_ids && row.storybook_gap && <p>{row.storybook_gap}</p>}
                {variants.length > 0 && (
                  <details>
                    <summary className="cursor-pointer">Variant links ({variants.length})</summary>
                    <ul className="grid gap-xs py-sm">
                      {variants.map(({ nodeId, storyId, cell }) => (
                        <li className="flex flex-wrap gap-sm" key={nodeId}>
                          <StoryLink id={storyId}>
                            {cell ?? storyId.split("--").at(-1)?.replaceAll("-", " ")}
                          </StoryLink>
                          <a
                            className={linkStyle}
                            href={figmaNode(nodeId)}
                            rel="noreferrer"
                            target="_blank"
                          >
                            Figma {nodeId}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
                {registerList(row.source).map((path) => (
                  <code key={path}>{path}</code>
                ))}
              </div>
            </details>
          );
        })}
      </section>
    </GuidePage>
  );
}

const meta = {
  parameters: guideParameters,
  title: "Storybook/Components",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const ComponentCatalogue: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("searchbox", { name: "Search components" }), "118:856");
    await userEvent.click(canvas.getByText("Button", { exact: true, selector: "summary" }));
    await expect(canvas.getByRole("link", { name: "Figma master" })).toHaveAttribute(
      "href",
      expect.stringContaining("node-id=118-856"),
    );
    await expect(canvas.getByRole("link", { name: "variant states" })).toHaveAttribute(
      "href",
      "./?path=/story/ui-actions-button--variant-states",
    );
  },
  render: () => <Catalogue />,
};
