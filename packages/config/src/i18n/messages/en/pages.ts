export const pagesEn = {
  errorPage: {
    eyebrow: "Server error",
    goBack: "Go Back",
    goHome: "Go Home",
    message: "Something went wrong. Please try again later.",
    title: "Internal Server Error",
  },
  notFoundPage: {
    goBack: "Go Back",
    goHome: "Go Home",
    message: "Oops! The page you're looking for doesn't exist.",
    title: "Page Not Found",
  },
  publicPageUnavailable: {
    eyebrow: "Page unavailable",
    goHome: "Go to homepage",
    message:
      "If you own this page, sign in to check its visibility. Otherwise, you can return to MyDevStudio.",
    signIn: "Owner sign in",
    title: "This page isn’t available.",
  },
};

export type PagesMessages = typeof pagesEn;
