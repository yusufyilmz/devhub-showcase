import { editCvPath, isPlaceholderUsername, portfolioTypes, usernameSchema } from "@internal/types";

import { appConfig } from "../config";
import { env } from "../env";

function publicHandle(username?: string) {
  const parsed = usernameSchema.safeParse(username);
  return parsed.success && !isPlaceholderUsername(parsed.data) ? parsed.data : undefined;
}

export function publicLinks(username: string, studio = env.MYDEVSTUDIO_ORIGIN) {
  const handle = publicHandle(username);
  if (!handle) throw new Error("A claimed username is required.");
  const profile = `${studio}/${handle}`;
  return {
    chat: `${profile}/chat`,
    cv: `${profile}/cv.pdf`,
    edit: `${profile}/edit`,
    icon: `${profile}/icon.svg`,
    profile,
    share: `${profile}/share.png`,
  };
}

export function authorHost(headers: Headers, expected = env.MYDEVPORTFOLIO_ORIGIN) {
  const host = new URL(expected).host;
  const forwarded = headers.get("x-forwarded-host");
  return headers.get("host") === host && (forwarded === null || forwarded === host);
}

export function authorRequest(request: Request, expected = env.MYDEVPORTFOLIO_ORIGIN) {
  // Next can normalize loopback addresses in request.url. Check the actual Host when supplied.
  if (request.headers.has("host")) return authorHost(request.headers, expected);
  return !request.headers.has("x-forwarded-host") && new URL(request.url).origin === expected;
}

export function sameOrigin(request: Request, expected = env.MYDEVPORTFOLIO_ORIGIN) {
  return request.headers.get("origin") === expected && authorRequest(request, expected);
}

export function selectedLayout(value: unknown) {
  return portfolioTypes.find(({ id }) => value === id)?.id;
}

/** Never carry arbitrary redirect targets or URL parameters through authentication. */
export function withLayout(
  path:
    | typeof appConfig.routes.start
    | typeof appConfig.routes.setup
    | typeof appConfig.routes.login
    | typeof appConfig.routes.authGoogle,
  value: unknown,
) {
  const layout = selectedLayout(value);
  return layout ? `${path}?layout=${layout}` : path;
}

export function ownerPath(
  snapshot: { profile: { templateChosen?: boolean }; username?: string },
  layout?: unknown,
) {
  const handle = publicHandle(snapshot.username);
  return handle && snapshot.profile.templateChosen !== false
    ? editCvPath(handle)
    : withLayout(appConfig.routes.setup, layout);
}
