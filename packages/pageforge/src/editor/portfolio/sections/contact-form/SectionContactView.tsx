import type { SpecialViewOptions } from "../types";
import { ContactForm } from "./fields/ContactForm";

/** Prepare a message for the visitor to send from their email app. */
export function SectionContactView({ section, language, preview }: SpecialViewOptions) {
  const options = section.options ?? {};
  if (!options.email) return null;
  return <ContactForm email={options.email} language={language} preview={preview} />;
}
