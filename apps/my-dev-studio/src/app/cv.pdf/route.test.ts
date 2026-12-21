import { readFileSync } from "node:fs";

import { afterEach, describe, expect, it, vi } from "vitest";

import { createCvDefinition, renderCv } from "@internal/assistant/cv";
import { profile } from "@internal/types";

const template = readFileSync(
  new URL("../../../../../packages/assistant/templates/cv.json.hbs", import.meta.url),
  "utf8",
);
const published = vi.hoisted(() => vi.fn());
vi.mock("@/features/cv/services/get-published-profile", () => ({
  getPublishedProfile: published,
}));

import { GET } from "./route";

describe("CvPdf", () => {
  afterEach(() => vi.resetAllMocks());
  describe("CV template", () => {
    it("escapes edited content, preserves unicode and only lists public projects", () => {
      const edited = {
        ...profile,
        name: 'Yusuf "Yılmaz" \\ résumé',
        projects: profile.projects.map((p) => ({
          ...p,
          description: `Edited ${p.name}`,
        })),
        summary: 'Line one\nLine two "quoted"',
      };
      const definition = createCvDefinition(edited, template);
      const content = JSON.stringify(definition.content);
      expect(content).toContain(JSON.stringify(edited.name).slice(1, -1));
      expect(content).toContain("Edited Yusuf Fitness OS");
      expect(content).not.toContain("Edited Bank Movements Classifier");
      expect(content).toContain("Boğaziçi University");
      expect(content).toContain("Present");
    });
    it("renders empty optional sections without invalid JSON or dangling headings", () => {
      const definition = createCvDefinition(
        {
          ...profile,
          education: [],
          experiences: [],
          languages: [],
          phone: "",
          projects: [],
          skills: {},
        },
        template,
      );
      expect(JSON.stringify(definition.content)).not.toContain("EXPERIENCE");
      expect(JSON.stringify(definition.content)).not.toContain("PUBLIC PROJECTS");
    });
    it("produces a real PDF with bundled fonts without external assets", async () => {
      const pdf = await renderCv(profile, template);
      expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
      expect(pdf.length).toBeGreaterThan(10000);
    });
  });
  describe("CV download", () => {
    it("uses the latest published profile on each download and sends a PDF attachment", async () => {
      published
        .mockResolvedValueOnce({
          profile: { ...profile, name: "New Name" },
          revision: 9,
        })
        .mockResolvedValueOnce({ profile, revision: 10 });
      const response = await GET();
      expect(response.status).toBe(200);
      expect(response.headers.get("Content-Type")).toBe("application/pdf");
      expect(response.headers.get("Content-Disposition")).toBe(
        'attachment; filename="New_Name_CV.pdf"',
      );
      expect(response.headers.get("Cache-Control")).toBe("no-store");
      expect(response.headers.get("X-Profile-Revision")).toBe("9");
      expect(
        Buffer.from(await response.arrayBuffer())
          .subarray(0, 5)
          .toString(),
      ).toBe("%PDF-");
      expect((await GET()).headers.get("X-Profile-Revision")).toBe("10");
      expect(published).toHaveBeenCalledTimes(2);
    });
    it("opens the PDF inline when requested by the résumé link", async () => {
      published.mockResolvedValue({ profile: { ...profile, name: "New Name" }, revision: 9 });
      const response = await GET(new Request("https://example.com/cv.pdf?view=1"));
      expect(response.headers.get("Content-Disposition")).toBe(
        'inline; filename="New_Name_CV.pdf"',
      );
      expect(response.headers.get("Content-Type")).toBe("application/pdf");
    });
    it("fails clearly when published storage is unavailable", async () => {
      published.mockRejectedValue(new Error("Unavailable"));
      const log = vi.spyOn(console, "error").mockImplementation(() => {});
      const response = await GET();
      expect(response.status).toBe(503);
      expect(response.headers.get("Cache-Control")).toBe("no-store");
      log.mockRestore();
    });
  });

  it("keeps PDF preferences independent for each profile", () => {
    const custom = {
      ...profile,
      appearance: { accent: "violet" as const, defaultTheme: "light" as const },
      cvSettings: {
        fontSize: 11 as const,
        includeLanguages: false,
        includeProjects: false,
        pageSize: "LETTER" as const,
        showEmail: false,
        showPhone: false,
      },
    };
    const definition = createCvDefinition(custom, template);
    expect(definition.pageSize).toBe("LETTER");
    expect(definition.defaultStyle?.fontSize).toBe(11);
    expect(JSON.stringify(definition.content)).not.toContain(profile.email);
    expect(JSON.stringify(definition.content)).not.toContain(profile.phone);
    expect(JSON.stringify(definition.content)).not.toContain("PUBLIC PROJECTS");
    expect(JSON.stringify(definition.content)).not.toContain("LANGUAGES");
    expect(createCvDefinition(profile, template).pageSize).toBe("A4");
  });

  it.each(["classic", "editorial", "compact"] as const)(
    "renders the %s CV layout as a PDF while preserving privacy settings",
    async (cvLayout) => {
      const edited = {
        ...profile,
        cvLayout,
        cvSettings: {
          fontSize: 10 as const,
          includeLanguages: true,
          includeProjects: true,
          pageSize: "A4" as const,
          showEmail: false,
          showPhone: false,
        },
      };
      const definition = createCvDefinition(edited, template);
      expect(JSON.stringify(definition.content)).not.toContain(profile.email);
      expect(JSON.stringify(definition.content)).not.toContain(profile.phone);
      expect(definition.pageMargins).toEqual(
        cvLayout === "editorial"
          ? [50, 48, 50, 48]
          : cvLayout === "compact"
            ? [36, 28, 36, 36]
            : [44, 36, 44, 44],
      );
      expect((await renderCv(edited, template)).subarray(0, 5).toString()).toBe("%PDF-");
    },
  );
});
