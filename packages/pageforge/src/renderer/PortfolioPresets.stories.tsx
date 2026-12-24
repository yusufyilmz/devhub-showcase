import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { createSectionCatalog } from "../catalog/sections/catalog";
import { readSection, serializeSection } from "../document/sections/documents";
import { ComposedSection } from "./ComposedSection";
import { sectionLandmarks } from "./landmarks";

const files = new Map<string, string>();
function illustrated(...artwork: [string, string][]) {
  return createSectionCatalog(
    artwork.map(([label, path]) => {
      const id = `10000000-0000-4000-8000-${String(files.size + 1).padStart(12, "0")}`;
      files.set(id, `${path}.svg`);
      return { bytes: 190, id, label, status: "approved" as const };
    }),
  );
}
const catalog = illustrated(["Atlas research interface", "/examples/atlas-interface"]);
const projects = illustrated(
  ["Wayfinder app", "/artwork/projects/art-pf-app"],
  ["Night Programme posters", "/artwork/projects/art-pf-posters"],
  ["Ledger dashboard", "/artwork/projects/art-pf-dashboard"],
  ["Corner Press identity", "/artwork/projects/art-pf-identity"],
);
const programs = illustrated(
  ["Verge planting illustration", "/artwork/programs/grove-vase"],
  ["School kit illustration", "/artwork/programs/field-window"],
  ["Street adoption illustration", "/artwork/programs/home-house"],
);
const people = illustrated(
  ...Array.from({ length: 9 }, (_, i): [string, string] => [
    `Team portrait ${i + 1}`,
    `/artwork/team/art-portrait-${i % 2 ? "warm" : "cool"}${i < 4 ? "" : "2"}`,
  ]),
);
const variants: Record<string, typeof catalog> = {
  "About personal": people,
  "Asymmetric gallery": projects,
  Contributors: people,
  "Featured collection": projects,
  "Featured program": programs,
  "Photography hero": illustrated(["Mountain landscape", "/artwork/landscapes/art-photo-peaks"]),
  Programs: programs,
  "Speaker grid": people,
  "Split image hero": illustrated(["Running coach", "/artwork/landscapes/art-trainer-run"]),
  Team: people,
};

function saved(name: string) {
  const section = (variants[name] ?? catalog).find((entry) => entry.kind === name)?.draft;
  if (!section) throw new Error(`Missing ${name} example`);
  return readSection(serializeSection(section));
}

const meta = {
  args: {
    assetUrl: (id: string) => files.get(id) ?? "",
    hrefForPage: () => undefined,
    section: saved("Featured project"),
    width: "contained",
  },
  component: ComposedSection,
  id: "pageforge-editor-portfolio-presets",
  parameters: { layout: "fullscreen" },
  title: "PageForge/Preview/Portfolio Presets",
} satisfies Meta<typeof ComposedSection>;
export default meta;
type Story = StoryObj<typeof meta>;

function gallery(...names: string[]): Story {
  const sections = names.map(saved);
  const landmarks = sectionLandmarks(sections);
  return {
    render: (args) => (
      <div className="grid grid-cols-1 gap-xl">
        {sections.map((section) => (
          <ComposedSection {...args} key={section.id} landmarks={landmarks} section={section} />
        ))}
      </div>
    ),
  };
}

export const HeroLayouts: Story = {
  ...gallery("Editorial hero", "Split image hero", "Photography hero"),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Lisbon")).toBeVisible();
    await expect(
      canvas.getByText("Coaching for people who sit too much and want to keep up."),
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Night altitude — a series" }),
    ).toBeVisible();
  },
};
export const Showcase: Story = {
  ...gallery("Showcase hero", "Portfolio summary"),
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole("heading", { level: 2, name: "The Atlas archive" }),
    ).toHaveLength(2);
    await expect(canvas.getByRole("link", { name: "Explore my work" })).toHaveAttribute(
      "href",
      "https://example.com/projects",
    );
    await expect(canvas.getByRole("link", { name: "View the Atlas archive" })).toHaveAttribute(
      "href",
      "https://example.com/archive",
    );
  },
};
export const Biographies: Story = {
  ...gallery("About studio", "About personal", "Field notes"),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("I work with cultural organizations and research teams."),
    ).toBeVisible();
    await expect(canvas.getByText("Test in context")).toBeVisible();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
};
export const People: Story = {
  ...gallery("Team", "Speaker grid", "Contributors"),
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText("Urban researcher")).toBeVisible());
    await expect(canvas.getAllByText(/^Contributor \d+$/)).toHaveLength(9);
    await expect(canvas.getByText("Contributor 9")).toBeVisible();
  },
};
export const FeaturedProjects: Story = {
  ...gallery("Featured project", "Featured collection"),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "View the Atlas archive" })).toHaveAttribute(
      "href",
      "https://example.com/archive",
    );
    await expect(canvas.getByText("Corner Press")).toBeVisible();
  },
};
export const AsymmetricGallery: Story = {
  args: { section: saved("Asymmetric gallery") },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Night Programme")).toBeVisible();
    await expect(canvas.getByRole("img", { name: "Corner Press identity" })).toBeVisible();
  },
};
export const Indexes: Story = {
  ...gallery("Project index", "Case index"),
  play: async ({ canvas, canvasElement }) => {
    for (const name of ["MyStudio", "Harbor Coffee"]) {
      const link = canvas.getByRole("link", { name });
      const target = link.getAttribute("href");
      if (!target) throw new Error("Missing index destination");
      await expect(canvasElement.querySelector(target)).toHaveTextContent(name);
    }
  },
};
export const Skills: Story = {
  ...gallery("Skill groups", "Skill cards", "Skill list", "Technical skills"),
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText("React Testing Library")).toBeVisible());
    await expect(canvas.getByText("Keyboard and screen reader checks.")).toBeVisible();
  },
};
export const SkillAccordion: Story = {
  args: { section: saved("Skill accordion") },
  play: async ({ canvas, userEvent }) => {
    const research = canvas.getByRole("button", { name: /Research/ });
    research.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(canvas.getByText("Usability testing")).toBeVisible());
    await userEvent.keyboard("{Enter}");
    await expect(research).toHaveAttribute("aria-expanded", "false");
  },
};
export const Roles: Story = {
  ...gallery("Role dossier", "Career history", "Diploma"),
  play: async ({ canvas, userEvent }) => {
    const role = canvas.getByRole("button", { name: /North Press/ });
    await userEvent.click(role);
    await waitFor(() => expect(role).toHaveAttribute("aria-expanded", "true"));
    await expect(canvas.getByRole("link", { name: "North Design School" })).toHaveAttribute(
      "href",
      "https://example.com/design-school",
    );
  },
};
export const Chronology: Story = {
  ...gallery("Publications", "Releases"),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("link", { name: /PDF/ })).toHaveLength(3);
    const groups = canvas.getAllByRole("navigation", { name: /PDF/ });
    await expect(new Set(groups.map((group) => group.getAttribute("aria-label"))).size).toBe(3);
    await expect(canvas.getByText("v0.4.0")).toBeVisible();
  },
};
export const Downloads: Story = {
  args: { section: saved("Download guide") },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Curriculum vitae" })).toBeVisible();
    await expect(canvas.getAllByText("File unavailable")).toHaveLength(3);
    await expect(canvas.queryByText("Not supplied")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

// Supply the existing public sample reel only to this story. The CV remains
// unavailable, and the unknown file size stays hidden.
const reel = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
function linkedResource() {
  const section = saved("Download guide");
  const resource = section.document.content[1];
  if (resource?.kind !== "group") throw new Error("Missing resource");
  const [intro, facts] = resource.children;
  if (intro?.kind !== "text" || facts?.kind !== "group")
    throw new Error("Missing resource details");
  intro.heading = "Sample reel";
  intro.body = "Flower video from MDN’s interactive examples.";
  for (const field of facts.children) {
    if (field.kind !== "card") throw new Error("Missing resource field");
    if (field.title === "File size") continue;
    field.enabled = true;
    if (field.title === "File name") field.description = "flower.mp4";
    if (field.title === "File type") field.description = "MP4";
    if (field.title === "Availability") {
      field.description = "Public link";
      field.actions = [
        {
          destination: { type: "external", url: reel },
          id: crypto.randomUUID(),
          kind: "button",
          label: "Open flower.mp4 (MP4)",
        },
      ];
    }
  }
  return readSection(serializeSection(section));
}
export const LinkedResource: Story = {
  args: { section: linkedResource() },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByText("File unavailable")).toHaveLength(2);
    await expect(canvas.getByText("flower.mp4")).toBeVisible();
    await expect(canvas.queryByText("File size")).not.toBeInTheDocument();
    const link = canvas.getByRole("link", { name: "Open flower.mp4 (MP4)" });
    await expect(canvas.getAllByRole("link")).toHaveLength(1);
    await expect(link).toHaveAttribute("href", reel);
    await userEvent.tab();
    await expect(link).toHaveFocus();
  },
};
export const Plans: Story = {
  ...gallery("Project offers", "Subscription tiers", "Training programmes"),
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("cell", { name: "Up to 5 pages" })).toBeVisible();
    await waitFor(() => expect(canvas.getByText("€8 · Per person, monthly")).toBeVisible());
    await expect(canvasElement.querySelectorAll("[data-featured-offer]")).toHaveLength(1);
    await expect(canvas.getByText("10 weeks · 2× week")).toBeVisible();
  },
};
export const Programs: Story = {
  ...gallery("Programs", "Featured program"),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText("Street adoption")).toHaveLength(2);
    await expect(canvas.getAllByRole("img", { name: "Street adoption illustration" })).toHaveLength(
      2,
    );
  },
};
export const Research: Story = {
  ...gallery("Research and teaching", "Courses by term"),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Street Gauges")).toBeVisible();
    await expect(canvas.getAllByText("Hydrology for planners")).toHaveLength(2);
  },
};

export const EditorialServices: Story = {
  ...gallery("Service list", "Numbered services", "Service index"),
  play: async ({ canvas, canvasElement }) => {
    await waitFor(() =>
      expect(
        canvas.getByText("Illustrated reports, guides, and publication systems."),
      ).toBeVisible(),
    );
    const target = canvas
      .getByRole("link", { name: "Linen, candles and place cards" })
      .getAttribute("href");
    if (!target) throw new Error("Missing editorial destination");
    await expect(canvasElement.querySelector(target)).toHaveTextContent(
      "Set before the first guest",
    );
  },
};

const withoutImages = createSectionCatalog([]).find(
  (entry) => entry.kind === "Service gallery",
)?.draft;
if (!withoutImages) throw new Error("Gallery should also work without images");
export const ServiceFallback: Story = {
  args: { section: withoutImages },
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText("Design research")).toBeVisible());
    await expect(canvas.getByText("Editorial design")).toBeVisible();
    await expect(canvas.queryByRole("img")).not.toBeInTheDocument();
  },
};

const turkish = saved("Service cards");
const services = turkish.document.content[0];
if (services?.kind !== "group") throw new Error("Missing service collection");
const [design, editorial] = services.children;
if (design?.kind !== "service" || editorial?.kind !== "service")
  throw new Error("Missing service pair");
turkish.document.header = { title: "Tasarım hizmetleri" };
services.layout = "stack";
design.item = {
  body: "Görüşmeler, saha araştırması ve kullanılabilirlik testleriyle farklı ihtiyaçları görünür kılıyor, sonuçları ekibinizle birlikte önceliklendiriyorum.",
  title: "Kapsayıcı tasarım araştırması",
  url: "https://example.com/research",
};
editorial.item = {
  body: "Karmaşık bilgileri anlaşılır raporlara, rehberlere ve kurumunuzun sürdürebileceği yayın sistemlerine dönüştürüyorum.",
  title: "Editoryal tasarım ve yayın sistemleri",
};
export const TurkishServices: Story = {
  args: { language: "tr", section: readSection(serializeSection(turkish)) },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "Kapsayıcı tasarım araştırması" });
    await waitFor(() => expect(link).toBeVisible());
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await expect(link).toHaveAttribute("href", "https://example.com/research");
  },
};

const feature = saved("Features · Product Bento");
const group = feature.document.content[0];
if (group?.kind !== "group" || group.children[0]?.kind !== "card")
  throw new Error("Missing feature card");
group.children[0].body =
  "Narrow the archive by topic, year, and organization. Choose multiple collections to compare local research findings with the complete survey. Open the full report to inspect the publication date and contributors.";
export const FeatureStress: Story = {
  args: { section: readSection(serializeSection(feature)) },
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(canvas.getByText(/publication date and contributors/)).toBeVisible(),
    );
    await expect(canvas.getByRole("img", { name: "Atlas research interface" })).toBeVisible();
    await waitFor(() => expect(canvas.getByText("Share a view")).toBeVisible());
  },
};
