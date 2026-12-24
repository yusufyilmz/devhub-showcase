import { composeStories } from "@storybook/react-vite";

import { VariantGallery } from "./VariantGallery";

type StoryModule = Parameters<typeof composeStories>[0];
type StoryExports = { default: object } & Record<string, object>;

/** Shows a file's own stories side by side, each with its args. `play` steps are not run. */
export function StoryGallery({ stories, wide }: { stories: StoryExports; wide?: boolean }) {
  const variants = Object.entries(composeStories(stories as StoryModule)).map(([name, Sample]) => {
    const Story = Sample as () => React.ReactNode;
    return [name, <Story key={name} />] as const;
  });
  return <VariantGallery variants={variants} wide={wide} />;
}
