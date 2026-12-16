import type { SectionEditorProps } from "../../sections/types";
import { AboutSectionEditor } from "./AboutSectionEditor";
import { AwardsSectionEditor } from "./AwardsSectionEditor";
import { ContactInfoSectionEditor } from "./ContactInfoSectionEditor";
import { SectionContentEditor } from "./SectionContentEditor";
import { TextSectionEditor } from "./TextSectionEditor";

export function EditSection(props: SectionEditorProps) {
  const type = props.section.sectionType;
  switch (type) {
    case "about":
      return <AboutSectionEditor {...props} />;
    case "awards":
      return <AwardsSectionEditor {...props} />;
    case "contact-info":
      return <ContactInfoSectionEditor {...props} />;
    case "text":
      return <TextSectionEditor {...props} />;
    case undefined:
      throw new Error("Choose a registered section type");
    default:
      return <SectionContentEditor {...props} type={type} />;
  }
}
