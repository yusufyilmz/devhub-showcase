import { SiteLoginScreen } from "@shared/ui/site-login";

export function AdminLogin({
  initialError = "",
  errorCode,
}: {
  initialError?: string;
  errorCode?: string;
}) {
  return <SiteLoginScreen errorCode={errorCode} initialError={initialError} site="my-dev-studio" />;
}
