import type { SellerApplication } from "@shared/mezatonline-lib/repositories/seller-applications";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Alert, AlertDescription } from "../../components/alert";
import { Badge } from "../../components/badge";
import { Banner } from "../../components/banner";
import { Card, CardContent } from "../../components/card";
import { HeaderLink } from "../../layout/header/header-link";
import { ShellLayout } from "../../layout/page/shell-layout";
import type { SellerApplicationState } from "../types/form-actions";
import { ApplicationForm } from "./application-form";

type ApplyToSell = (
  state: SellerApplicationState,
  formData: FormData,
) => Promise<SellerApplicationState>;

export function SellerApplicationPage({
  applyToSell,
  application,
  error,
  locale,
  lot,
  messages,
}: {
  applyToSell: ApplyToSell;
  application: SellerApplication | null;
  error: string | null;
  locale: Locale;
  lot: string;
  messages: Messages;
}) {
  const labels = messages.sellerApplication;

  return (
    <ShellLayout
      description={messages.accountDashboard.businessVerificationLead}
      headerActions={
        <>
          <HeaderLink href={{ pathname: `/${locale}/listing-policy`, query: { lot } }}>
            {messages.listingPolicy.title}
          </HeaderLink>
          <HeaderLink href={{ pathname: `/${locale}/account/items`, query: { lot } }}>
            {messages.accountDashboard.manageItems}
          </HeaderLink>
        </>
      }
      title={messages.accountDashboard.businessVerification}
    >
      <section aria-labelledby="verification-steps" className="grid max-w-3xl gap-3">
        <h2 className="font-display text-2xl" id="verification-steps">
          {labels.stepsTitle}
        </h2>
        <ol className="grid gap-3 text-sm leading-relaxed">
          <li className="rounded-xl border bg-card px-4 py-3">{labels.steps.listing}</li>
          <li className="rounded-xl border bg-card px-4 py-3">{labels.steps.details}</li>
          <li className="rounded-xl border bg-card px-4 py-3">{labels.steps.decision}</li>
        </ol>
      </section>
      <Card className="max-w-3xl py-4 sm:py-6">
        <CardContent className="px-4 sm:px-6">
          {error ? (
            <Alert variant="destructive">
              <AlertDescription>{labels.loadError}</AlertDescription>
            </Alert>
          ) : application ? (
            <dl className="grid gap-5 [&_dt]:text-sm [&_dt]:font-medium [&_dt]:text-muted-foreground">
              {application.status === "pending" && (
                <Banner className="mb-0" role="status">
                  {labels.awaiting}
                </Banner>
              )}
              {application.status === "verified" && (
                <Banner className="mb-0" role="status" variant="success">
                  {labels.acceptedNote}
                </Banner>
              )}
              {application.status === "rejected" && (
                <Banner className="mb-0" role="status" variant="destructive">
                  {labels.declinedNote}
                </Banner>
              )}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl bg-secondary/50 px-4 py-3">
                <dt>{labels.verification}</dt>
                <dd>
                  <Badge variant={application.status === "rejected" ? "destructive" : "secondary"}>
                    {labels.status[application.status]}
                  </Badge>
                </dd>
              </div>
              <div className="grid gap-5 px-4 sm:grid-cols-2 [&_dd]:mt-1 [&_dd]:wrap-anywhere">
                <div>
                  <dt>{labels.displayName}</dt>
                  <dd>{application.display_name}</dd>
                </div>
                <div>
                  <dt>{labels.sellerType}</dt>
                  <dd>{labels[application.seller_type]}</dd>
                </div>
                <div>
                  <dt>{labels.city}</dt>
                  <dd>{application.city}</dd>
                </div>
                {application.business_name && (
                  <div>
                    <dt>{labels.businessName}</dt>
                    <dd>{application.business_name}</dd>
                  </div>
                )}
              </div>
            </dl>
          ) : (
            <ApplicationForm applyToSell={applyToSell} labels={labels} locale={locale} lot={lot} />
          )}
        </CardContent>
      </Card>
    </ShellLayout>
  );
}
