import { describe, expect, it } from "vitest";

import { pathToMetaTitle } from "./index.ts";

describe("pathToMetaTitle", () => {
  it.each([
    [
      "packages/pageforge/src/editor/portfolio/layout-editor/LayoutEditor.stories.tsx",
      "Studio/layout-editor/LayoutEditor",
    ],
    ["apps/my-dev-studio/src/components/page-shell/page-shell.stories.tsx", "UI/Layout/Page Shell"],
    [
      "packages/pageforge/src/editor/portfolio/cv-settings-editor/CvSettingsEditor.stories.tsx",
      "Studio/cv-settings-editor/CvSettingsEditor",
    ],
    [
      "apps/my-dev-studio/src/features/pageforge/portfolios/review-section/ReviewSection.stories.tsx",
      "UI/Sections/Review Section",
    ],
    [
      "apps/my-dev-studio/src/features/pageforge/portfolios/managed-portfolios/transfer-portfolio/TransferPortfolio.stories.tsx",
      "Studio/transfer-portfolio/TransferPortfolio",
    ],
  ])("preserves the published story URL for %s", (file, title) => {
    expect(pathToMetaTitle(file)).toBe(title);
  });

  it.each([
    ["features/platform/home/HomePage", "App/Platform/Home/Home Page"],
    ["features/studio/components/StudioHome", "App/Studio/Studio Home"],
    ["components/error/ErrorPage", "App/Error/Error Page"],
  ])("groups MyDevStudio %s under App", (file, title) => {
    expect(pathToMetaTitle(`apps/my-dev-studio/src/${file}.stories.tsx`)).toBe(title);
  });

  it("keeps feature folders in other packages", () => {
    expect(pathToMetaTitle("public-packages/ui/src/features/Card.stories.tsx")).toBe(
      "UI/Features/Card",
    );
  });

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

  it("uses the UI library title for shared components", () => {
    expect(pathToMetaTitle("public-packages/ui/src/layout/flex/Flex.stories.tsx")).toBe(
      "UI/Layout/Flex",
    );
  });

  it("names UI stories from the package, area, and component", () => {
    expect(
      pathToMetaTitle("public-packages/ui/src/cards/project-card/ProjectCard.stories.tsx"),
    ).toBe("UI/Cards/Project Card");
    expect(pathToMetaTitle("public-packages/ui/src/layout/hero/hero-surface.stories.tsx")).toBe(
      "UI/Layout/Hero/Hero Surface",
    );
    expect(pathToMetaTitle("public-packages/ui/src/sections/section/SectionGrid.stories.tsx")).toBe(
      "UI/Sections/Section/Section Grid",
    );
    expect(
      pathToMetaTitle(
        "public-packages/ui/src/buttons/download-cv-button/DownloadCVButton.stories.tsx",
      ),
    ).toBe("UI/Buttons/Download CV Button");
    expect(
      pathToMetaTitle("public-packages/ui/src/forms/notification-preferences/index.stories.tsx"),
    ).toBe("UI/Forms/Notification Preferences");
    expect(
      pathToMetaTitle("public-packages/ui/src/feedback/empty-state/Examples.stories.tsx"),
    ).toBe("UI/Feedback/Empty State");
    expect(pathToMetaTitle("public-packages/ui/src/forms/input-otp/Examples.stories.tsx")).toBe(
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

  it("preserves Storybook titles when a story moves into the app", () => {
    expect(
      pathToMetaTitle("apps/my-dev-studio/src/features/billing/components/BillingPage.stories.tsx"),
    ).toBe("Storybook/Billing Page");
    expect(pathToMetaTitle("apps/storybook-app/src/stories/themes.stories.tsx")).toBe(
      "Storybook/Themes",
    );
  });
});
