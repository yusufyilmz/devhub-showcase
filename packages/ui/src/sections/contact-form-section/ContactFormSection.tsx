import "../section/sections.css";

import { Mail } from "lucide-react";

import { ContactForm } from "../../forms";
import { presenterStyles, sectionPresentationClassName } from "../styles";
import type { SectionProps } from "../types";
import { SectionContactView } from "./SectionContactView";

export function ContactFormSection(props: SectionProps) {
  const { section, language, preview } = props;
  if (section.options?.layout !== "contact-split") {
    if (!section.visible) return null;
    return (
      <section
        aria-labelledby={`${section.id}-heading`}
        className={sectionPresentationClassName(
          section.composition ?? "contact-form",
          "contact-form",
          "contact",
        )}
        data-alignment={section.options?.alignment ?? "left"}
        data-columns={section.options?.columns ?? 3}
        data-section-type="contact-form"
        id={section.id}
      >
        <h2 id={`${section.id}-heading`}>{section.title}</h2>
        {section.options?.description && (
          <p className={presenterStyles.element8}>{section.options.description}</p>
        )}
        <SectionContactView {...props} type="contact-form" />
      </section>
    );
  }
  if (!section.visible) return null;

  const headingId = `${section.id}-heading`;
  const { description, email } = section.options;
  return (
    <section
      aria-labelledby={headingId}
      className="@container scroll-mt-24 min-w-0 py-xl"
      data-section-layout="contact-split"
      data-section-type="contact-form"
      id={section.id}
    >
      <div className="grid min-w-0 gap-md @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <header className="grid min-w-0 content-start gap-md rounded-xl border border-border/70 bg-linear-to-br from-primary/10 via-card to-card p-lg wrap-anywhere @lg:p-xl">
          <h2 className="text-balance text-3xl font-semibold tracking-tight" id={headingId}>
            {section.title}
          </h2>
          {description && (
            <p className="max-w-prose leading-relaxed text-muted-foreground">{description}</p>
          )}
          {email && (
            <span className="inline-flex min-w-0 items-start gap-s text-sm font-medium text-foreground">
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              <span className="wrap-anywhere">{email}</span>
            </span>
          )}
        </header>
        {email && <ContactForm email={email} language={language} preview={preview} />}
      </div>
    </section>
  );
}
