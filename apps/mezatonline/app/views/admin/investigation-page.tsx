import type { AuctionInvestigation } from "@shared/mezatonline-lib/repositories/auction-investigation";
import { investigationFindings } from "@shared/mezatonline-lib/repositories/auction-investigation";
import { Input as SharedInput } from "@shared/ui/input";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { SelectField, SelectOption } from "../../components/select-field";
import { ShellLayout } from "../../layout/page/shell-layout";

export function InvestigationPage({
  action,
  locale,
  messages,
  report,
  saved,
  slug,
}: {
  action: (form: FormData) => Promise<void>;
  locale: Locale;
  messages: Messages;
  report: AuctionInvestigation | null;
  saved: boolean;
  slug: string;
}) {
  const labels = messages.investigation;
  return (
    <ShellLayout description={labels.saved} title={labels.title}>
      <form action={`/${locale}/admin/investigations`} className="grid max-w-md gap-3" method="get">
        <div className="grid gap-2">
          <Label htmlFor="investigation-slug">{labels.slug}</Label>
          <Input defaultValue={slug} id="investigation-slug" name="slug" required />
        </div>
        <Button className="justify-self-start" type="submit">
          {labels.open}
        </Button>
      </form>
      {saved && <Banner role="status">{labels.saved}</Banner>}
      {slug && !report && <p className="text-sm text-muted-foreground">{labels.empty}</p>}
      {report && (
        <div className="grid max-w-3xl gap-5">
          <p className="text-sm">
            {report.state} · <time dateTime={report.startsAt}>{report.startsAt}</time>
            {" – "}
            <time dateTime={report.endsAt}>{report.endsAt}</time>
          </p>
          {report.signals.length > 0 && (
            <ul className="flex flex-wrap gap-2 text-sm">
              {report.signals.map((signal) => (
                <li className="rounded-full border px-3 py-1" key={signal}>
                  {signal}
                </li>
              ))}
            </ul>
          )}
          <ol className="grid gap-2 text-sm">
            {report.timeline.map((entry) => (
              <li key={`${entry.at}-${entry.kind}-${entry.detail}`}>
                <time dateTime={entry.at}>{entry.at}</time> · {entry.kind} · {entry.detail}
              </li>
            ))}
          </ol>
          <form action={action} className="grid gap-3">
            <SharedInput name="slug" type="hidden" unstyled value={report.slug} />
            <div className="grid gap-2">
              <Label htmlFor="investigation-finding">{labels.finding}</Label>
              <SelectField
                className="h-11 rounded-md border bg-background px-3"
                defaultValue={investigationFindings[0]}
                id="investigation-finding"
                name="finding"
              >
                {investigationFindings.map((finding) => (
                  <SelectOption key={finding} value={finding}>
                    {labels.findings[finding]}
                  </SelectOption>
                ))}
              </SelectField>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="investigation-reason">{labels.reason}</Label>
              <Input id="investigation-reason" maxLength={1000} name="reason" required />
            </div>
            <Button className="justify-self-start" type="submit">
              {labels.save}
            </Button>
          </form>
        </div>
      )}
    </ShellLayout>
  );
}
