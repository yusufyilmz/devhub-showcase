import { cookies } from "next/headers";

import { supabaseServer } from "@shared/mezatonline-lib/db/server";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";

import { isLocale } from "@mezatonline/i18n";

import { authCallbackPath, oauthLotCookie } from "@/app/auth/oauth";

import { emitOperationalEvent } from "../../../telemetry";

function redirectTo(location: string) {
  return new Response(null, {
    headers: { "Cache-Control": "no-store", Location: location, "Referrer-Policy": "no-referrer" },
    status: 303,
  });
}

export async function GET(request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response(null, { status: 404 });

  const search = new URL(request.url).searchParams;
  const code = search.get("code");
  const tokenHash = search.get("token_hash");
  const isInvite = !code && !!tokenHash && search.get("type") === "invite";
  const cookieStore = await cookies();
  const lot = lotSlug(isInvite ? null : cookieStore.get(oauthLotCookie)?.value);
  cookieStore.set(oauthLotCookie, "", { maxAge: 0, path: authCallbackPath(locale) });
  const failed = `/${locale}/sign-in?lot=${lot}&auth=failed`;
  const requestId = crypto.randomUUID();
  if (search.has("error") || (code ? !!tokenHash : !isInvite)) {
    await emitOperationalEvent({
      errorCode: "auth_failed",
      event: "auth.callback.failed",
      operation: "auth_callback",
      outcome: "failure",
      requestId,
    });
    return redirectTo(failed);
  }

  const supabase = await supabaseServer();
  if (!supabase) {
    await emitOperationalEvent({
      errorCode: "not_configured",
      event: "auth.callback.failed",
      operation: "auth_callback",
      outcome: "failure",
      requestId,
    });
    return redirectTo(failed);
  }

  const { data, error } = code
    ? await supabase.auth.exchangeCodeForSession(code)
    : await supabase.auth.verifyOtp({ token_hash: tokenHash ?? "", type: "invite" });
  if (error || !data.session || !data.user?.email_confirmed_at) {
    if (data.session) await supabase.auth.signOut({ scope: "local" });
    await emitOperationalEvent({
      errorCode: "auth_failed",
      event: "auth.callback.failed",
      operation: "auth_callback",
      outcome: "failure",
      requestId,
    });
    return redirectTo(failed);
  }
  await emitOperationalEvent({
    event: "auth.callback.completed",
    operation: "auth_callback",
    outcome: "success",
    requestId,
  });
  return redirectTo(`/${locale}?lot=${lot}`);
}
