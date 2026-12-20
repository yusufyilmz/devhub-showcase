import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen } from "storybook/test";

import { SiteEditor } from "./SiteEditor";

const pageId = "10000000-0000-4000-8000-000000000001";
const siteId = "10000000-0000-4000-8000-000000000002";
const base = `/studio/sites/${siteId}`;
const meta = {
  args: {
    addTemplate: async () => {},
    archived: [],
    links: {
      apps: `${base}/apps`,
      collections: `${base}/collections`,
      create: `${base}/pages/new`,
      domains: `${base}/domains`,
      export: `/api${base}/export`,
      languages: `${base}/languages`,
      page: (id) => `${base}/pages/${id}`,
      preview: (id) => `${base}/pages/${id}/preview`,
      release: `${base}/release`,
      sites: "/studio/sites",
    },
    manage: async () => {},
    pages: [{ id: pageId, slug: "home", title: "Home" }],
    restore: async () => {},
    save: async () => {},
    site: {
      handle: "coast",
      id: siteId,
      settings: {
        homePageId: pageId,
        navigation: [pageId],
        schemaVersion: 1,
        theme: "system",
        title: "Coastal journal",
      },
    },
    usage: null,
  },
  component: SiteEditor,
  title: "PageForge/Site Builder/Site Editor",
} satisfies Meta<typeof SiteEditor>;
export default meta;
export const ExportSite: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "More" }));
    const consent = await screen.findByRole("checkbox", { name: /draft and withdrawn entries/ });
    await expect(consent).toBeRequired();
    await expect(consent).not.toBeChecked();
    await expect(screen.getByRole("link", { name: "Download configuration" })).toBeVisible();
    await userEvent.click(consent);
    await expect(consent).toBeChecked();
  },
};

export const SiteNavigation: StoryObj<typeof meta> = {
  args: {
    claimHandle: async () => {},
    pages: [
      ...meta.args.pages,
      { id: "10000000-0000-4000-8000-000000000003", slug: "about", title: "About" },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Settings" }));
    await expect(await screen.findByRole("textbox", { name: "Site handle" })).toHaveValue("coast");
    await userEvent.click(screen.getByRole("switch", { name: "Show About in navigation" }));
    const move = screen.getByRole("button", { name: "Move About up" });
    await userEvent.click(move);
    await expect(move).toBeDisabled();
  },
};
