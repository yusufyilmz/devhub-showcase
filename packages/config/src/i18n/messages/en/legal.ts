export const legalEn = {
  and: "and",
  back: "Back to MyDevStudio",
  contact: "Privacy and account requests",
  contactDescription:
    "MyDevStudio is maintained by Yusuf Yılmaz. For access, correction, export, deletion or other account questions, email:",
  googleNotice:
    "Google sign-in shares your name, profile picture and email address to identify your account. Importing additional profile details is a separate, optional step.",
  lastUpdated: "Last updated: 5 December 2026",
  notice: "Before continuing, review our",
  privacy: {
    description: "How MyDevStudio and PageForge use your information and the choices you have.",
    sections: [
      {
        body: "We process account identifiers, sign-in details, preferences and the content you choose to save, such as website drafts, portfolio information, CVs and workspace records. Requests also involve technical information needed to operate and protect the service, such as IP addresses and error information.",
        title: "Information we process",
      },
      {
        body: "Google provides your basic identity, including your name, email address and profile picture, to authenticate your account through Supabase. Signing in does not publish a website or give MyDevStudio access to your Gmail mailbox. Importing additional Google profile details requires a separate permission step; you review the available details before applying them to a draft.",
        title: "Sign in with Google",
      },
      {
        body: "We use your information to authenticate you, save your work and provide the features you request. Draft content stays private until you choose to publish it. Publication makes the selected information available according to your sharing settings. Unpublishing does not remove copies other people have downloaded or search engines have cached. Review website and PDF visibility separately before sharing.",
        title: "Private drafts and published content",
      },
      {
        body: "Connected services use the permissions and information needed for the features you enable. Google Calendar and Tasks connections and Google profile import have separate authorization steps. When you request AI features, the relevant messages, uploaded CV or selected draft information may be sent to OpenAI to produce the result. Review generated content before saving or publishing it. Avoid submitting sensitive information that the requested feature does not need.",
        title: "Optional integrations and AI",
      },
      {
        body: "MyDevStudio uses Vercel for hosting and Supabase for authentication and storage. Configured features may also use OpenAI, Stripe, Redis infrastructure and connected providers such as Google or Trello. Providers process information needed to deliver their services and may operate outside your country. MyDevStudio does not sell your personal information. Google user data is used for the features you request, not for advertising or training generalized AI models.",
        title: "Service providers",
      },
      {
        body: "Authentication uses cookies to keep you signed in. Browser storage remembers choices such as language, appearance and local interface state. You can clear browser storage or sign out; doing so may reset preferences or end your session. Clearing browser storage does not delete your server account or saved drafts.",
        title: "Cookies and browser storage",
      },
      {
        body: "Saved account data is retained to provide your workspace. You can edit your content, change publication settings and request access, export, correction or deletion by contacting the maintainer below. Some records may need to be retained for security, billing or legal obligations; backup removal follows the relevant provider's retention process. You can revoke Google access in your Google Account connections. Revoking access does not itself delete information already saved in MyDevStudio.",
        title: "Retention, deletion and your choices",
      },
      {
        body: "This page describes the service's current data practices. We update it when those practices change and show the revision date above. Contact the maintainer if you need help understanding how a feature handles your information.",
        title: "Policy updates",
      },
    ],
    title: "Privacy Policy",
  },
  signIn: "Sign in",
  terms: {
    description:
      "The terms for using MyDevStudio, PageForge and their connected workspace features.",
    sections: [
      {
        body: "By using MyDevStudio, you agree to these terms. MyDevStudio provides tools to create websites, portfolios and CVs and to use optional workspace features. You are responsible for keeping your account secure and for activity performed through it. Do not impersonate another person or access accounts and information without authorization.",
        title: "Using the service",
      },
      {
        body: "You keep ownership of the content you submit. You permit MyDevStudio and its service providers to store, process and display that content as needed to provide the features you request. Only upload content you have permission to use. Check accuracy, copyright, personal information and publication settings before sharing. You are responsible for your published content and for obtaining any permissions it requires.",
        title: "Your content and publication",
      },
      {
        body: "Do not use the service for unlawful content, fraud, harassment, malware, spam or infringement of other people's rights. Do not bypass access controls, interfere with other users or abuse provider integrations and usage limits. Access may be restricted to address abuse, protect users or meet legal obligations.",
        title: "Acceptable use",
      },
      {
        body: "AI output can be incomplete or incorrect. Review it before relying on it, applying edits or publishing. Connecting an external service is optional and is also subject to that provider's terms and availability. MyDevStudio cannot guarantee third-party results, uninterrupted integrations or that generated content is suitable for your particular purpose.",
        title: "AI and connected services",
      },
      {
        body: "Available features, allowances and plan details are shown in Studio. Stripe sandbox checkout is a test flow and does not charge real money; do not enter real card details into a sandbox checkout. Any live paid offer must show its applicable price and billing terms before purchase. Nothing on this page creates a paid subscription by itself.",
        title: "Plans and payments",
      },
      {
        body: "Features may change or become unavailable, especially during preview releases. Keep your own copies of important work. You can stop using MyDevStudio, unpublish your content and contact the maintainer to request account deletion. Necessary restrictions or closure do not remove rights or obligations that continue under applicable law.",
        title: "Availability and account closure",
      },
      {
        body: "Nothing in these terms excludes rights or protections that cannot be waived under applicable law. We may update these terms as the service changes; the revision date appears above. For questions about the service or these terms, contact the maintainer below.",
        title: "Your rights and these terms",
      },
    ],
    title: "Terms of Service",
  },
};

export type LegalMessages = typeof legalEn;
