import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { pathToMetaTitle, rewriteStoryTitle, runRewriteMdTitles } from "./rewrite-titles.ts";

describe("runRewriteMdTitles", () => {
  it("finds stories across workspace packages and skips generated output", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "rewrite-titles-"));
    const original = 'export default { title: "Old" };\n';
    const stories = [
      ["apps/storybook-app/src/stories/welcome.stories.tsx", "Storybook/Welcome"],
      ["packages/new-package/stories/button.stories.jsx", "Packages/New Package/Button"],
      ["packages/new-package/root.stories.ts", "Packages/New Package/Root"],
      ["tools/demo/src/stories/preview.stories.js", "Demo/Preview"],
      ["tools/demo/src/stories/overview.stories.mjs", "Demo/Overview"],
    ] as const;
    const generated = "packages/new-package/dist/button.stories.jsx";
    try {
      fs.writeFileSync(
        path.join(root, "pnpm-workspace.yaml"),
        "packages: [apps/*, packages/*, tools/*]\n",
      );
      for (const relativePath of [...stories.map(([file]) => file), generated]) {
        const file = path.join(root, relativePath);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, original);
      }

      const cwd = path.join(root, "packages/new-package");
      await runRewriteMdTitles({ cwd, dryRun: true });
      for (const [file] of stories) {
        expect(fs.readFileSync(path.join(root, file), "utf8"), file).toBe(original);
      }

      await runRewriteMdTitles({ cwd });
      for (const [file, title] of stories) {
        expect(fs.readFileSync(path.join(root, file), "utf8"), file).toContain(`title: "${title}"`);
      }
      expect(fs.readFileSync(path.join(root, generated), "utf8")).toBe(original);
    } finally {
      fs.rmSync(root, { force: true, recursive: true });
    }
  });
});

describe("pathToMetaTitle", () => {
  it.each([
    ["apps/my-dev-studio/src/features/pageforge/site-builder/SiteAppsView", "Site/Apps"],
    ["apps/my-dev-studio/src/features/pageforge/site-builder/SiteLanguages", "Site/Languages"],
    ["apps/my-dev-studio/src/features/pageforge/site-builder/SitesView", "Live builders"],
    [
      "apps/my-dev-studio/src/features/portfolios/public/engineer/EngineerPage",
      "Portfolio/Engineer/Engineer Page",
    ],
    ["packages/pageforge/src/editor/templates/StarterGallery", "Templates/Starter Gallery"],
    ["apps/storybook-app/src/stories/pageforge-mockups/PageForge", "Trials/Builders"],
    ["apps/storybook-app/src/stories/pageforge-mockups/new-trial", "Trials/New Trial"],
    ["apps/storybook-app/src/stories/pageforge-guide", "Start here"],
  ])("groups %s under PageForge", (file, group) => {
    expect(pathToMetaTitle(`${file}.stories.tsx`)).toBe(`PageForge/${group}`);
  });

  it.each([
    ["ui", "UI"],
    ["ui_old", "UI Old"],
  ])("keeps the %s library title distinct for matching story paths", (folder, title) => {
    expect(pathToMetaTitle(`packages/${folder}/src/layout/flex/Flex.stories.tsx`)).toBe(
      `${title}/Layout/Flex`,
    );
  });

  it("names UI stories from the package, area, and component", () => {
    expect(pathToMetaTitle("packages/ui/src/cards/project-card/ProjectCard.stories.tsx")).toBe(
      "UI/Cards/Project Card",
    );
    expect(pathToMetaTitle("packages/ui/src/layout/hero/hero-surface.stories.tsx")).toBe(
      "UI/Layout/Hero/Hero Surface",
    );
    expect(pathToMetaTitle("packages/ui/src/sections/section/SectionGrid.stories.tsx")).toBe(
      "UI/Sections/Section/Section Grid",
    );
    expect(
      pathToMetaTitle("packages/ui/src/buttons/download-cv-button/DownloadCVButton.stories.tsx"),
    ).toBe("UI/Buttons/Download CV Button");
    expect(
      pathToMetaTitle("packages/ui/src/forms/notification-preferences/index.stories.tsx"),
    ).toBe("UI/Forms/Notification Preferences");
    expect(pathToMetaTitle("packages/ui/src/feedback/empty-state/Examples.stories.tsx")).toBe(
      "UI/Feedback/Empty State",
    );
    expect(pathToMetaTitle("packages/ui/src/forms/input-otp/Examples.stories.tsx")).toBe(
      "UI/Forms/Input OTP",
    );
  });

  it("drops the assistant components folder and keeps section leaves", () => {
    expect(
      pathToMetaTitle("packages/assistant/src/components/chat/chat-bubble/ChatBubble.stories.tsx"),
    ).toBe("Assistant/Chat/Chat Bubble");
    expect(
      pathToMetaTitle("packages/assistant/src/components/sections/home-section/hero.stories.tsx"),
    ).toBe("Assistant/Sections/Home Section/Hero");
    expect(
      pathToMetaTitle(
        "packages/assistant/src/components/sections/faq-section/FAQSection.stories.tsx",
      ),
    ).toBe("Assistant/Sections/FAQ Section");
    expect(
      pathToMetaTitle(
        "packages/assistant/src/components/sections/youtube-section/YouTubeSection.stories.tsx",
      ),
    ).toBe("Assistant/Sections/YouTube Section");
  });

  it("names stories that live in the Storybook app", () => {
    expect(pathToMetaTitle("apps/storybook-app/src/stories/BillingPage.stories.tsx")).toBe(
      "Storybook/Billing Page",
    );
    expect(pathToMetaTitle("apps/storybook-app/src/stories/themes.stories.tsx")).toBe(
      "Storybook/Themes",
    );
  });
});

describe("rewriteStoryTitle", () => {
  it("replaces the meta title and leaves args.title alone", () => {
    const source = `const meta = {
  args: { title: "Keep the project name" },
  title: "Storybook App UI/Cards/Project Card/Projectcard",
} satisfies Meta;
`;
    const { next, previousTitle } = rewriteStoryTitle(source, "UI/Cards/Project Card");
    expect(previousTitle).toBe("Storybook App UI/Cards/Project Card/Projectcard");
    expect(next).toContain('args: { title: "Keep the project name" }');
    expect(next).toContain('title: "UI/Cards/Project Card"');
  });

  it("leaves title props outside meta and inside JSX", () => {
    const source = `const items = [{ title: "First project" }];
const meta = {
  decorators: [(Story) => <Heading title="Subscription settings" />],
  title: "Old",
};
`;
    const { next } = rewriteStoryTitle(source, "Storybook/Billing Page");
    expect(next).toContain('title: "First project"');
    expect(next).toContain('title="Subscription settings"');
    expect(next).toContain('title: "Storybook/Billing Page"');
  });

  it("updates a typed meta object", () => {
    const source = `const meta: Meta<typeof Button> = {
  title: "Storybook App UI/Buttons/Button",
} satisfies Meta<typeof Button>;
`;
    const { next } = rewriteStoryTitle(source, "UI/Buttons/Button");
    expect(next).toContain('title: "UI/Buttons/Button"');
  });

  it("updates an exported meta object and a STORY_TITLE constant", () => {
    const source = `const STORY_TITLE = "Old";
export default { title: STORY_TITLE };
`;
    const { next, previousTitle } = rewriteStoryTitle(source, "Storybook/Themes");
    expect(previousTitle).toBe("Old");
    expect(next).toContain('const STORY_TITLE = "Storybook/Themes"');
    expect(next).toContain("title: STORY_TITLE");
  });
});
