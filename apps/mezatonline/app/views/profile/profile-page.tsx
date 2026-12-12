import type { MemberOrder } from "@shared/mezatonline-lib/repositories/auctions";
import type { MarketplaceSave } from "@shared/mezatonline-lib/repositories/marketplace-saves";
import type { ProfileDetails } from "@shared/mezatonline-lib/repositories/profiles";
import { isMemberUsername } from "@shared/mezatonline-lib/services/marketplace";
import { Input as SharedInput } from "@shared/ui/input";
import { NativeSelect } from "@shared/ui_old/native-select";
import { CircleAlert } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Alert, AlertDescription } from "../../components/alert";
import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { Card, CardContent } from "../../components/card";
import { DecorativeIcon } from "../../components/decorative-icon";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { HeaderLink } from "../../layout/header/header-link";
import { ShellLayout } from "../../layout/page/shell-layout";
import type { MarketplaceSaveAction } from "../marketplace/marketplace-save-form";
import type { ProfileSaveState } from "../types/form-actions";
import { MarketplaceSaves } from "./marketplace-saves";
import { MemberOrders } from "./member-orders";
import { ProfileForm } from "./profile-form";

type UpdateProfile = (state: ProfileSaveState, formData: FormData) => Promise<ProfileSaveState>;

export function ProfilePage({
  error,
  locale,
  lot,
  messages,
  orders,
  profile,
  saveAction,
  privacyAction,
  privacyStatus,
  saveFailed,
  saves,
  updateProfile,
  watchlistFailed,
}: {
  error: string | null;
  locale: Locale;
  lot: string;
  messages: Messages;
  orders: MemberOrder[] | null;
  profile: ProfileDetails | null;
  privacyAction?: (form: FormData) => Promise<void>;
  privacyStatus?: string;
  saveAction: MarketplaceSaveAction;
  saveFailed: boolean;
  saves: MarketplaceSave[] | null;
  updateProfile: UpdateProfile;
  watchlistFailed?: boolean;
}) {
  const labels = messages.accountDashboard;
  return (
    <ShellLayout
      description={labels.privateAccount}
      innerClassName="grid gap-5"
      title={labels.title}
    >
      <AccountLinks labels={labels} locale={locale} lot={lot} username={profile?.username} />
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section aria-labelledby="account-activity" className="grid gap-5">
          <h2 className="font-display text-2xl" id="account-activity">
            {labels.activity}
          </h2>
          <MarketplaceSaves
            action={saveAction}
            entries={saves}
            labels={messages.marketplaceSaves}
            locale={locale}
            lot={lot}
            saveFailed={saveFailed}
            watchlistFailed={watchlistFailed}
          />
          <MemberOrders
            costLabels={messages.orderCheckout}
            labels={labels}
            locale={locale}
            orders={orders}
          />
        </section>
        <section aria-labelledby="account-profile" className="grid gap-5">
          <h2 className="font-display text-2xl" id="account-profile">
            {labels.profileSettings}
          </h2>
          <Card className="scroll-mt-4 py-4 sm:py-6" id="profile-settings">
            <CardContent className="px-4 sm:px-6">
              {error ? (
                <Alert variant="destructive">
                  <DecorativeIcon icon={CircleAlert} />
                  <AlertDescription>{messages.profile.loadError}</AlertDescription>
                </Alert>
              ) : (
                <ProfileForm
                  labels={messages.profile}
                  locale={locale}
                  profile={profile}
                  updateProfile={updateProfile}
                />
              )}
            </CardContent>
          </Card>
          <section aria-label={labels.optionalSettings} className="grid gap-3">
            <HeaderLink
              href={{ pathname: `/${locale}/account/business-verification`, query: { lot } }}
            >
              {labels.businessVerification}
            </HeaderLink>
            <p className="max-w-prose text-sm text-muted-foreground">{labels.privacyNotice}</p>
            {privacyStatus === "saved" && <Banner role="status">{labels.privacySaved}</Banner>}
            {privacyStatus === "failed" && (
              <Banner role="alert" variant="destructive">
                {labels.privacyFailed}
              </Banner>
            )}
            {privacyAction && (
              <form action={privacyAction} className="grid max-w-md gap-3">
                <SharedInput name="lot" type="hidden" unstyled value={lot} />
                <div className="grid gap-2">
                  <Label htmlFor="privacy-kind">{labels.privacyKind}</Label>
                  <NativeSelect
                    className="h-11 rounded-md border bg-background px-3"
                    defaultValue="access"
                    id="privacy-kind"
                    name="kind"
                    unstyled
                  >
                    {Object.entries(labels.privacyKinds).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </NativeSelect>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="privacy-note">{labels.privacyNote}</Label>
                  <Input id="privacy-note" maxLength={1000} name="note" required />
                </div>
                <Button className="justify-self-start" type="submit">
                  {labels.privacySubmit}
                </Button>
              </form>
            )}
          </section>
        </section>
      </div>
    </ShellLayout>
  );
}

function AccountLinks({
  labels,
  locale,
  lot,
  username,
}: {
  labels: Messages["accountDashboard"];
  locale: Locale;
  lot: string;
  username?: string | null;
}) {
  const store =
    username && isMemberUsername(username) ? `/${locale}/${username}` : "#profile-settings";
  const links = [
    { href: store, name: labels.myStore },
    { href: { pathname: `/${locale}/account/items`, query: { lot } }, name: labels.manageItems },
    { href: `/${locale}/account/auctions`, name: labels.myAuctions },
    { href: "#liked-items", name: labels.likes },
    { href: "#followed-members", name: labels.following },
    { href: "#purchases", name: labels.purchases },
    { href: "#sales", name: labels.sales },
  ];

  return (
    <nav
      aria-label={labels.title}
      className="grid grid-cols-2 gap-2 rounded-xl border bg-card p-2 sm:flex sm:flex-wrap"
    >
      {links.map(({ href, name }) => (
        <HeaderLink href={href} key={name}>
          {name}
        </HeaderLink>
      ))}
    </nav>
  );
}
