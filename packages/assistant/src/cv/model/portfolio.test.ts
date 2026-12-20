import { describe, expect, it } from "vitest";

import { formatPortfolioPeriod as formatDateRange, profile } from "@internal/types";

import { createCVModel } from "./cv-model";
import { formatAllCV, formatters } from "./formatter";

const CV_MODEL = createCVModel(profile);

describe("CV content", () => {
  it("shares verified experience, projects and languages with the AI without inventing skill durations", () => {
    const prompt = formatAllCV(CV_MODEL);
    expect(prompt).toContain(profile.summary);
    expect(prompt).toContain("dLocal");
    expect(prompt).toContain("Yusuf Fitness OS");
    expect(prompt).toContain("Spanish (Intermediate)");
    expect(prompt).not.toMatch(/2024 years|10-20 legacy|Nazmi Soner/);
    expect(formatters.contact(CV_MODEL.contact)).toContain(profile.phone);
    expect(formatters.contact(CV_MODEL.contact)).not.toContain("[object Object]");
  });
  it("renders an ongoing job as Present and keeps dates consistent across timezones", () => {
    expect(formatDateRange("2024-12-01", null)).toBe("Dec 2024 - Present");
    expect(formatDateRange("2021-10-01", "2024-10-01")).toBe("Oct 2021 - Oct 2024");
  });
});
