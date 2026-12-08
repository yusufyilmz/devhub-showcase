const googleFailed = "Google sign in did not complete. Try again or use your password.";

export const loginEn = {
  siteLoginScreen: {
    "my-dev-studio": {
      backLabel: "← Back to portfolio",
      brand: "↗ MyDevStudio",
      description:
        "Sign in to create your portfolio and downloadable CV. Your information stays private until you publish it.",
      errors: {
        google_failed: googleFailed,
        not_owner: "Please sign in with a confirmed Google account.",
        setup: "Portfolio storage is not ready. Complete the Supabase migration first.",
      },
      eyebrow: "YOUR CONTENT, YOUR CONTROL",
      submitLabel: "Open studio →",
      titleLines: ["Welcome to your", "portfolio studio."] as readonly [string, string],
    },
  },
};

export type LoginMessages = typeof loginEn;
