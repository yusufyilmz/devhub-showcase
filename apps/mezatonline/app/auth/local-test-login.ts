import {
  localTestLoginCredentials as credentials,
  localTestLoginEnabled as enabled,
} from "@shared/auth/login";
import { env } from "@shared/env/mezatonline";

function localSettings() {
  return {
    LOCAL_TEST_EMAIL: env.LOCAL_TEST_EMAIL,
    LOCAL_TEST_LOGIN: env.LOCAL_TEST_LOGIN,
    LOCAL_TEST_PASSWORD: env.LOCAL_TEST_PASSWORD,
    NEXT_PUBLIC_SUPABASE_URL: env.NEXT_PUBLIC_SUPABASE_URL,
    NODE_ENV: env.NODE_ENV,
  };
}

export function localTestLoginEnabled() {
  return enabled(localSettings());
}

export function localTestLoginCredentials() {
  return credentials(localSettings());
}
