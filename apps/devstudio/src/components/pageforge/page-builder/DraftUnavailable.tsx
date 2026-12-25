import { getMessages, type Locale } from "@internal/config/i18n";
import { Alert } from "@mystudio/ui/alert";
import { Button } from "@mystudio/ui/button";
import { StudioPage } from "@mystudio/ui/studio";

import { sitesPath } from "@/lib/pageforge/routes";

export function DraftUnavailable({ locale, retry }: { locale: Locale; retry: string }) {
  const copy = getMessages(locale).studio.draftRecovery;
  return (
    <StudioPage title={copy.title} width="sm">
      <Alert description={copy.description} title={copy.warning} />
      <div className="flex flex-wrap gap-sm">
        <Button href={retry}>{copy.retry}</Button>
        <Button href={sitesPath} variant="outline">
          {copy.back}
        </Button>
      </div>
    </StudioPage>
  );
}
