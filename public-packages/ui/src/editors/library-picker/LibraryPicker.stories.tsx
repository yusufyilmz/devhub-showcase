import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { LibraryPicker } from "./LibraryPicker";

const items = [
  {
    content: <h3>Watercolor studies</h3>,
    description: "Paintings and prints",
    id: "art",
    title: "Artwork",
  },
  {
    content: <h3>Poetry collection</h3>,
    description: "First editions",
    id: "books",
    title: "Books",
  },
];

const meta = {
  component: LibraryPicker,
  title: "UI/Editors/Library Picker",
} satisfies Meta<typeof LibraryPicker>;
export default meta;
type Story = StoryObj<typeof meta>;

const catalog = {
  emptyMessage: "No matching collections",
  filterLabel: "Find a collection",
  items,
  previewTitle: "Collection preview",
  resultsLabel: "Collections",
};

export const Search: Story = {
  args: catalog,
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox");
    await userEvent.type(search, "editions");
    await userEvent.click(canvas.getByRole("button", { name: "Books First editions" }));
    await expect(canvas.getByText("Poetry collection")).toBeVisible();
    await userEvent.clear(search);
  },
};

export const Empty: Story = {
  args: { ...catalog, items: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("No matching collections");
  },
};

export const Editor: Story = {
  args: { items, mode: "editor", resultsLabel: "Edit collection" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Books First editions" }));
    await expect(canvas.getByRole("region", { name: "Books" })).toHaveTextContent(
      "Poetry collection",
    );
  },
};

export const AllVariants: StoryObj = {
  render: () => <StoryGallery stories={{ default: meta, Editor, Empty, Search }} />,
};
