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
    "my-fitness-app": {
      backLabel: "Explore the demo →",
      brand: "↗ My Fitness Studio",
      description:
        "Sign in with Google or your My Fitness Studio account to open your private workspace.",
      errors: {
        google_failed: googleFailed,
        setup: "Sign in is unavailable. Check setup or try again.",
        unconfirmed: "Confirm your account before continuing.",
      },
      eyebrow: "A LITTLE BETTER, EVERY DAY",
      submitLabel: "Open my day →",
      titleLines: ["Welcome back,", "pick up where you left off."] as readonly [string, string],
    },
  },
};

export type LoginMessages = typeof loginEn;
