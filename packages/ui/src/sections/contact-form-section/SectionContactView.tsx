import { ContactForm } from "../../forms";
import type { SpecialViewOptions } from "../types";

/** Contact section: a contact form that sends to the owner's email. */
export function SectionContactView({ section, language, preview }: SpecialViewOptions) {
  const options = section.options ?? {};
  if (!options.email) return null;
  return <ContactForm email={options.email} language={language} preview={preview} />;
}
