import { getMessages } from "@internal/config/i18n";
import { supabaseConfigured } from "@mystudio/services/auth/config";
import { SiteLoginScreen } from "@mystudio/ui/site-login";

import { appConfig } from "../../config";
import { env } from "../../env";
import { getLocale } from "../../utils/locale";
import { withLayout } from "../../utils/origins";

export const metadata = {
  robots: { follow: false, index: false },
  title: { absolute: appConfig.brand.name },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[]; layout?: string | string[] }>;
}) {
  const { error, layout } = await searchParams;
  const locale = await getLocale();
  const { login, legal } = getMessages(locale);
  const tr = locale === "tr";
  const configured = supabaseConfigured(env);
  return (
    <SiteLoginScreen
      contentId="main"
      errorCode={typeof error === "string" ? error : undefined}
      googleAction={configured ? withLayout(appConfig.routes.authGoogle, layout) : undefined}
      initialError={
        configured
          ? undefined
          : tr
            ? "Giriş henüz yapılandırılmadı."
            : "Sign-in is not configured yet."
      }
      labels={login.form}
      legal={{
        and: legal.and,
        googleNotice: legal.googleNotice,
        notice: legal.notice,
        privacy: { title: legal.privacy.title },
        terms: { title: legal.terms.title },
      }}
      routes={{
        backHref: tr ? "/tr" : "/",
        privacyHref: `${env.MYDEVSTUDIO_ORIGIN}/auth/privacy`,
        sessionEndpoint: appConfig.routes.authSession,
        successPath: withLayout(appConfig.routes.start, layout),
        termsHref: `${env.MYDEVSTUDIO_ORIGIN}/auth/terms`,
      }}
      siteText={{
        ...login.siteLoginScreen.mystudio,
        brand: appConfig.brand.mark,
        submitLabel: tr ? "Portfolyomu aç →" : "Open my portfolio →",
      }}
    />
  );
}
