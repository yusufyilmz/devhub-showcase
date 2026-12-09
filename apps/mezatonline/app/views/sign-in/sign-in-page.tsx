import type { Locale, Messages } from "@mezatonline/i18n";

import { ShellLayout } from "../../layout/page/shell-layout";
import { LoginPanel } from "../site-login/login-panel";
import type { SignInState } from "../types/form-actions";

type SignInAction = (state: SignInState, formData: FormData) => Promise<SignInState>;

export function SignInPage({
  authFailed,
  googleEnabled,
  localTestLogin,
  locale,
  lot,
  messages,
  signIn,
  signInWithGoogle,
  signInWithLocalTest,
}: {
  authFailed: boolean;
  googleEnabled: boolean;
  localTestLogin: boolean;
  locale: Locale;
  lot: string;
  messages: Messages;
  signIn: SignInAction;
  signInWithGoogle: (formData: FormData) => Promise<void>;
  signInWithLocalTest: (formData: FormData) => Promise<void>;
}) {
  const backHref = `/${locale}?lot=${encodeURIComponent(lot)}`;

  return (
    <ShellLayout className="pb-[70px] pt-0">
      <LoginPanel
        authFailed={authFailed}
        backHref={backHref}
        backLabel={messages.signIn.back}
        googleEnabled={googleEnabled}
        locale={locale}
        localTestLogin={localTestLogin}
        lot={lot}
        messages={messages}
        signIn={signIn}
        signInWithGoogle={signInWithGoogle}
        signInWithLocalTest={signInWithLocalTest}
      />
      <p className="mx-auto mt-4 max-w-md text-center text-sm text-muted-foreground">
        {messages.signIn.privacyNotice}{" "}
        <a className="underline underline-offset-4" href={`/${locale}/listing-policy`}>
          {messages.listingPolicy.title}
        </a>
      </p>
    </ShellLayout>
  );
}
