import type { Locale } from "@internal/config/i18n";
import { authorableSectionTypes, type PageAction } from "@internal/types";

import { LibraryPreviewSlot } from "./LibraryPreviewSlot";
import { HomeLibrarySection } from "./sections/HomeLibrarySection";

export function SectionLibrary({ action, locale }: { action: PageAction; locale: Locale }) {
  return (
    <HomeLibrarySection action={action} count={authorableSectionTypes.length} locale={locale}>
      <LibraryPreviewSlot locale={locale} />
    </HomeLibrarySection>
  );
}
