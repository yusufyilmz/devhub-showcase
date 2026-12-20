import { createCn } from "cn/config";

// Match the density utilities in the UI foundation so caller spacing overrides win.
export const cn = createCn({
  extend: {
    theme: {
      spacing: ["xs", "s", "sm", "md", "lg", "xl", "2xl", "3xl"],
      text: ["body", "item", "section", "display-sm", "display", "display-lg"],
    },
  },
});
