import type { ReactNode } from "react";

import { format, getMessages, type Locale } from "@internal/config/i18n";
import { authorableSectionTypes, type PageAction } from "@internal/types";
import { Button } from "@mystudio/ui/button";
import { LibraryBlock } from "@mystudio/ui/library-block";

import { LibraryPreviewSlot } from "../LibraryPreviewSlot";

type HomeLibrarySectionProps = {
  action: PageAction;
  children?: ReactNode;
  count?: number;
  locale?: Locale;
};

export function HomeLibrarySection({
  action,
  children,
  count = authorableSectionTypes.length,
  locale = "en",
}: HomeLibrarySectionProps) {
  const {
    homeLibrarySection: copy,
    homePricingSection: { buttons },
  } = getMessages(locale).home;
  const { cvImport, templates } = copy.cards;
  return (
    <LibraryBlock
      accent={copy.title2}
      description={format(copy.description, { count })}
      eyebrow={copy.eyebrow}
      headingId="library-title"
      id="section-library"
      stat={{
        caption: copy.sectionTypesSteps,
        label: copy.sectionTypes,
        note: copy.sectionTypesNote,
        value: count,
      }}
      title={copy.title1}
      workflows={[
        {
          action: (
            <Button className="mt-[20px]" href={action.href} size="landing">
              {buttons.startCv} <span aria-hidden="true">↗</span>
            </Button>
          ),
          description: cvImport.description,
          eyebrow: cvImport.eyebrow,
          id: "cv-import",
          note: cvImport.note,
          title: cvImport.title,
        },
        {
          action: (
            <Button href={action.href} variant="link">
              {buttons.explore}
            </Button>
          ),
          description: templates.description,
          eyebrow: templates.eyebrow,
          id: "templates",
          title: templates.title,
        },
      ]}
    >
      {children === undefined ? <LibraryPreviewSlot locale={locale} /> : children}
    </LibraryBlock>
  );
}
