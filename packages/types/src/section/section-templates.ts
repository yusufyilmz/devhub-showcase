import type { CustomSection } from "./custom-sections";

export type SectionTemplateFile = {
  format: "mystudio.sections";
  version: 1;
  name: string;
  includesContent: boolean;
  sections: CustomSection[];
};
export type SavedSectionTemplate = SectionTemplateFile & { id: string };
