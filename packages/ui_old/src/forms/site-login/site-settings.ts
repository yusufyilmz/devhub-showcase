/** Sign-in pages per app. Text lives in the `login.siteLoginScreen` catalog. */
export type LoginSiteId = "my-dev-studio";

export const loginSiteSettings: Record<
  LoginSiteId,
  {
    backHref: string;
    contentId?: string;
    successPath: string;
    titleEmphasis: "second" | "none";
  }
> = {
  "my-dev-studio": {
    backHref: "/",
    contentId: "admin-content",
    successPath: "/studio",
    titleEmphasis: "second",
  },
};
