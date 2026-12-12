import { Input as SharedInput } from "@shared/ui/input";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/card";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { SelectField, SelectOption } from "../../components/select-field";
import { Textarea } from "../../components/textarea";

export function MarketplaceTrustForm({
  action,
  labels,
  locale,
  lot,
  notice,
}: {
  action: (form: FormData) => Promise<void>;
  labels: Messages["marketplaceTrust"];
  locale: Locale;
  lot: string;
  notice?: string;
}) {
  return (
    <Card className="my-5 max-w-2xl">
      <CardHeader>
        <CardTitle>
          <h2>{labels.title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {notice === "saved" && (
          <Banner role="status" variant="success">
            {labels.saved}
          </Banner>
        )}
        {notice === "failed" && (
          <Banner role="alert" variant="destructive">
            {labels.failed}
          </Banner>
        )}
        <form action={action} className="grid gap-3">
          <SharedInput name="locale" type="hidden" unstyled value={locale} />
          <SharedInput name="lot" type="hidden" unstyled value={lot} />
          <Label htmlFor="trust-operation">{labels.action}</Label>
          <SelectField
            className="min-h-11 rounded-lg border bg-background px-2"
            defaultValue={Object.keys(labels.operations)[0]}
            id="trust-operation"
            name="operation"
          >
            {Object.entries(labels.operations).map(([value, label]) => (
              <SelectOption key={value} value={value}>
                {label}
              </SelectOption>
            ))}
          </SelectField>
          <Label htmlFor="trust-subject">{labels.subject}</Label>
          <Input id="trust-subject" maxLength={80} name="subject" required />
          <Label htmlFor="trust-note">{labels.reason}</Label>
          <Textarea id="trust-note" maxLength={1000} name="note" required />
          <Button className="justify-self-start" type="submit">
            {labels.save}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
