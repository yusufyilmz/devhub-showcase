const googleFailed = "Google sign in did not complete. Try again or use your password.";

export const loginEn = {
  form: {
    access: "Workspace access",
    email: "Email",
    emailPlaceholder: "you@example.com",
    failure: "Could not sign in.",
    google: "Continue with Google",
    hidePassword: "Hide password",
    invalidEmail: "Enter a valid email address.",
    invalidEmailHint: "For example, you@example.com.",
    localFailure: "Local login failed.",
    localLogin: "Continue as local test user",
    localNotice: "Development only · Uses your local Supabase test account",
    orEmail: "or sign in with email",
    password: "Password",
    showPassword: "Show password",
    signingIn: "Signing in…",
    visualDescription: "Sign in to access your saved work and manage your account.",
    visualTitle: "Pick up where you left off.",
  },
  siteLoginScreen: {
    mystudio: {
      backLabel: "← Back to portfolio",
      brand: "↗ MyStudio",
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
