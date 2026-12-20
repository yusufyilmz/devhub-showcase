import { z } from "zod";

import { readBoundedBody } from "../http/read-body.ts";
import { AuthAccessError, type AuthClient, requireConfirmedUser, sameOrigin } from "./access.ts";

export interface AuthHandlerOptions<Client extends AuthClient> {
  accessErrorCode?: string;
  accessErrorMessage?: string;
  /** App-specific provisioning/authorization; called only after verified identity. */
  afterSignIn?: (client: Client) => Promise<unknown>;
  /** Throttle both the trusted client address and normalized account before password verification. */
  allowPasswordSignIn: (request: Request, email: string) => Promise<boolean>;
  callbackPath?: string;
  createClient: () => Promise<Client>;
  isAccessError?: (error: unknown) => boolean;
  loginPath?: string;
  setupErrorMessage?: string;
  successPath?: string;
}

function appPath(path: string) {
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\"))
    throw new Error("Auth paths must be local application paths.");
  return path;
}

/** Routes are app configuration, never read from query parameters or forwarded hosts. */
export function createAuthHandlers<Client extends AuthClient>(options: AuthHandlerOptions<Client>) {
  const login = appPath(options.loginPath ?? "/login");
  const success = appPath(options.successPath ?? "/dashboard");
  const callback = appPath(options.callbackPath ?? "/auth/callback");
  const isAccessError = (error: unknown) =>
    error instanceof AuthAccessError || Boolean(options.isAccessError?.(error));
  const redirect = (origin: string, path: string) =>
    new Response(null, {
      headers: {
        "Cache-Control": "no-store",
        Location: new URL(path, origin).href,
        "Referrer-Policy": "no-referrer",
      },
      status: 303,
    });
  const failurePath = (code: string) =>
    `${login}${login.includes("?") ? "&" : "?"}error=${encodeURIComponent(code)}`;
  const json = (body: unknown, status = 200) =>
    Response.json(body, {
      headers: { "Cache-Control": "private, no-store" },
      status,
    });
  const credentialsRejected = () =>
    json({ error: "Could not sign in. Check your credentials or try again later." }, 401);
  const verify = async (client: Client) => {
    await requireConfirmedUser(client);
    await options.afterSignIn?.(client);
  };
  const signInFailure = (reason: unknown) =>
    json(
      {
        error: isAccessError(reason)
          ? (options.accessErrorMessage ?? "Confirm your account before continuing.")
          : (options.setupErrorMessage ?? "Sign in is unavailable. Check setup or try again."),
      },
      isAccessError(reason) ? 403 : 503,
    );
  const verifyOrSignOut = async (client: Client) => {
    try {
      await verify(client);
    } catch (reason) {
      await client.auth.signOut({ scope: "local" });
      throw reason;
    }
  };
  const startGoogle = async (origin: string) => {
    const client = await options.createClient();
    const { data, error } = await client.auth.signInWithOAuth({
      options: {
        queryParams: { prompt: "select_account" },
        redirectTo: new URL(callback, origin).href,
        skipBrowserRedirect: true,
      },
      provider: "google",
    });
    if (error || !data.url) throw new Error("Could not start Google sign in");
    return data.url;
  };
  return {
    async callback(request: Request) {
      const url = new URL(request.url);
      const code = url.searchParams.get("code");
      if (!code || url.searchParams.has("error"))
        return redirect(url.origin, failurePath("google_failed"));
      try {
        const client = await options.createClient();
        const { error } = await client.auth.exchangeCodeForSession(code);
        if (error) return redirect(url.origin, failurePath("google_failed"));
        try {
          await verify(client);
        } catch (reason) {
          await client.auth.signOut({ scope: "local" });
          return redirect(
            url.origin,
            failurePath(
              isAccessError(reason) ? (options.accessErrorCode ?? "unconfirmed") : "setup",
            ),
          );
        }
        return redirect(url.origin, success);
      } catch {
        return redirect(url.origin, failurePath("google_failed"));
      }
    },
    async google(request: Request) {
      if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
      const origin = new URL(request.url).origin;
      try {
        const url = await startGoogle(origin);
        // OAuth destination comes from the configured Supabase SDK, never a request parameter.
        const response = new Response(null, {
          headers: { "Cache-Control": "no-store", Location: url },
          status: 303,
        });
        return response;
      } catch {
        return redirect(origin, failurePath("google_failed"));
      }
    },
    async signIn(request: Request) {
      if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
      let input: unknown;
      try {
        const body = await readBoundedBody(request, 10_000);
        if (!body) return json({ error: "The sign in request is too large." }, 413);
        input = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body));
      } catch {
        return json({ error: "Enter your email and password." }, 400);
      }
      const parsed = z
        .object({ email: z.string().trim().pipe(z.email()), password: z.string().min(1).max(300) })
        .safeParse(input);
      if (!parsed.success) return json({ error: "Enter your email and password." }, 400);
      try {
        if (!(await options.allowPasswordSignIn(request, parsed.data.email.toLowerCase())))
          return credentialsRejected();
        const client = await options.createClient();
        const { error } = await client.auth.signInWithPassword(parsed.data);
        if (error) return credentialsRejected();
        await verifyOrSignOut(client);
        return json({ ok: true });
      } catch (reason) {
        return signInFailure(reason);
      }
    },
    async signOut(request: Request) {
      if (!sameOrigin(request)) return json({ error: "Invalid request origin." }, 403);
      try {
        const client = await options.createClient();
        const { error } = await client.auth.signOut({ scope: "local" });
        if (error) throw error;
        return json({ ok: true });
      } catch {
        return json({ error: "Could not sign out. Try again." }, 503);
      }
    },
    startGoogle,
  };
}
