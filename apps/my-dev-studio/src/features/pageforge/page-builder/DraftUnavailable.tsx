import { getMessages, type Locale } from "@internal/config/i18n";
import { Alert } from "@mydevstudio/ui/alert";
import { Button } from "@mydevstudio/ui/button";

import { sitesPath } from "../routes";

export function DraftUnavailable({ locale, retry }: { locale: Locale; retry: string }) {
  const copy = getMessages(locale).studio.draftRecovery;
  return (
    <main
      className="mx-auto grid w-full max-w-xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <h1 className="text-2xl font-semibold text-foreground">{copy.title}</h1>
      <Alert description={copy.description} title={copy.warning} />
      <div className="flex flex-wrap gap-sm">
        <Button href={retry}>{copy.retry}</Button>
        <Button href={sitesPath} variant="outline">
          {copy.back}
        </Button>
      </div>
    </main>
  );
}
