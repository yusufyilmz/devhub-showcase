import { format, getMessages, type Locale } from "@internal/config/i18n";
import { getPortfolioCopy } from "@internal/types";

type LayoutAction = { href: string; signedIn: boolean };

function sharedLayout(locale: Locale, action: LayoutAction) {
  const { home, legal, chat } = getMessages(locale);
  const { hide, show, settings } = chat.companion;
  const href = locale === "tr" ? "/tr" : "/";
  const homeFooter = home.homeFooter;
  return {
    companionLabels: { hide, settings, show },
    footerGroups: [
      {
        links: [
          {
            href: action.href,
            label: action.signedIn ? homeFooter.openStudio : homeFooter.signIn,
          },
          { href: "/studio/billing", label: homeFooter.plans },
        ],
        title: homeFooter.studio,
      },
      {
        links: [
          { href: `${href}#examples`, label: homeFooter.websiteExamples },
          { href: `${href}#features`, label: homeFooter.exploreStudioFeatures },
          { href: `${href}#section-library`, label: homeFooter.exploreHowItWorks },
        ],
        title: homeFooter.explore,
      },
      {
        links: [
          { href: `${href}#questions`, label: homeFooter.commonQuestions },
          { href: "/auth/privacy", label: legal.privacy.title },
          { href: "/auth/terms", label: legal.terms.title },
          {
            external: true,
            href: "https://github.com/yusufyilmz/mydevstudio",
            label: homeFooter.sourceOnGitHub,
          },
        ],
        title: homeFooter.resources,
      },
    ],
    footerLabels: {
      createWebsite: homeFooter.createWebsite,
      credit: format(home.homeFooter.credit, { year: new Date().getFullYear() }),
      description: homeFooter.description,
      navigation: getPortfolioCopy(locale).footerNavigation,
    },
    homeHref: href,
  };
}

export function platformLayoutLabels(locale: Locale, homeAction?: LayoutAction) {
  const { home } = getMessages(locale);
  const action = homeAction ?? { href: "/login", signedIn: false };
  const layout = sharedLayout(locale, action);
  // Homepage links stay on the current document.
  const prefix = homeAction ? "" : layout.homeHref;
  const copy = { ...home.homeHeader, ...home.homeLanding.nav, skip: home.homePage.skipToContent };
  return {
    ...layout,
    action,
    labels: copy,
    links: [
      { href: `${prefix}#examples`, label: copy.examples },
      { href: `${prefix}#start`, label: copy.start },
      { href: `${prefix}#features`, label: copy.studio },
      { href: `${prefix}#themes`, label: copy.themes },
      { href: `${prefix}#section-library`, label: copy.sections },
      { href: `${prefix}#questions`, label: copy.navQuestions },
    ],
  };
}

export function studioLayoutLabels(locale: Locale, links: { href: string; label: string }[]) {
  const { home, studio } = getMessages(locale);
  const { switchToDark, switchToLight } = home.homeHeader;
  const workspace = { href: "/studio", signedIn: true };
  const layout = sharedLayout(locale, workspace);
  const copy = studio.shell;
  return {
    ...layout,
    labels: { ...copy, switchToDark, switchToLight },
    links: [
      { href: workspace.href, label: copy.workspace },
      ...links,
      { href: `${layout.homeHref}#examples`, label: copy.examples },
      { href: `${layout.homeHref}#questions`, label: copy.help },
    ],
  };
}
