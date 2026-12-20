import type { Meta, StoryObj } from "@storybook/react-vite";

import { profile } from "@internal/types";

import { CvVersionsEditor } from "./CvVersionsEditor";

const meta = {
  component: CvVersionsEditor,
  title: "PageForge/Portfolio/CV Versions/CV Versions Editor",
} satisfies Meta<typeof CvVersionsEditor>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  args: {
    downloadHref: (id) => `/api/cv-variants/${id}/pdf`,
    load: async () => ({ revision: 0, variants: [] }),
    profile,
    save: async (library) => ({ ...library, revision: library.revision + 1 }),
    sourceRevision: 1,
  },
};
