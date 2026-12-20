# Shared UI

## When to read

Find a reusable React component, load its styles or check how it works across themes.

`@mydevstudio/ui` has no workspace dependencies. Your app supplies routes, translations, session state and storage.

| Task | Start here |
| --- | --- |
| Find an existing control, story or public import | [Component catalog](CATALOG.md#component-index) and [package exports](package.json) |
| Load CSS, diagnose missing utilities or scope a preview theme | [Styling and themes](docs/styling.md) |
| Compare a story with its Figma master or check Code Connect | [Storybook and Code Connect](docs/storybook.md) |
| Build a reusable section or edit a saved page | [Section primitives](CATALOG.md#sections) and [PageForge’s section contract](../../packages/pageforge/docs/section-contract.md) |

## Use it in a Next.js app

The package ships TypeScript, React components and CSS. Next.js compiles the source in the app build, so this workspace has no separate `build` script. Run `pnpm test:publish` from the repository root to check the packaged exports in a fresh project. The [npm guide](docs/npm.md) includes an example. Use React and React DOM 19, Next.js 16 and Tailwind CSS 4. To try the private package locally, run `pnpm pack` in the UI directory and install the resulting tarball in the consuming app with `pnpm add /path/to/archive.tgz`.

Supply your own image and video URLs. Studio and Storybook load their media from `src/assets` in this repository. The archive excludes that directory, story examples and test helpers.

1. Add `"@mydevstudio/ui"` to `transpilePackages` in the app’s Next.js configuration.
2. Load `@import "@mydevstudio/ui/foundation.css";` once in the app’s main Tailwind stylesheet. Import that stylesheet in the root layout.
3. Import each component from its [public entry point](package.json). The [styling guide](docs/styling.md) covers document defaults, source detection and theme inheritance.

```tsx
import { Button } from "@mydevstudio/ui/button";
import { ThemeScope } from "@mydevstudio/ui/theme-scope";

export function BidPreview() {
  return (
    <ThemeScope mode="dark" brand="emerald" appearance={{ spacing: "comfortable" }}>
      <Button type="button">Place bid</Button>
    </ThemeScope>
  );
}
```

## Account menu

`ProfileMenu` opens a dropdown by default. Give it the links the account can use and a sign-out callback. Menu items have no individual borders. Use `presentation="panel"` when embedding account details and custom children inside another surface.

```tsx
"use client";

import { ProfileMenu } from "@mydevstudio/ui/profile-menu";

export function AccountMenu({ onSignOut }: { onSignOut: () => void }) {
  return (
    <ProfileMenu
      name="Ada Kaya"
      initials="AK"
      aria-label="Hesap"
      groups={[{ id: "account", items: [{ href: "/bids", label: "Tekliflerim" }] }]}
      signOut={{ label: "Çıkış yap", onSelect: onSignOut }}
    />
  );
}
```

The app handles the session and enforces permissions on the server. Hiding a link only changes the menu.

## Sign-in and localization

`SiteLoginScreen` uses English defaults. Override only the strings you need. Supply trusted app routes and pass a POST URL or a bound server action for `googleAction`. Omit that prop to hide Google sign-in.

```tsx
import { SiteLoginScreen } from "@mydevstudio/ui/site-login";

export function SignIn() {
  return (
    <SiteLoginScreen
      routes={{
        backHref: "/auctions",
        sessionEndpoint: "/accounts/sign-in",
        successPath: "/account/bids",
        privacyHref: "/policies/privacy",
        termsHref: "/policies/terms",
      }}
      siteText={{ brand: "Auction House", submitLabel: "Giriş yap" }}
      labels={{ password: "Şifre" }}
      legal={{ privacy: { title: "Gizlilik Politikası" } }}
    />
  );
}
```

The session endpoint receives a JSON POST with the email and password. Only supply `routes.localTestEndpoint` when the server enables local test login.

## Reusable page controls

| Import | What the app supplies |
| --- | --- |
| `FAQList` from `@mydevstudio/ui/faq-list` | Questions and answers. Keep the page heading and links outside the list. |
| `LibraryPicker` from `@mydevstudio/ui/library-picker` | Items with stable IDs, titles and previews, plus search and empty-state labels. Use `mode="editor"` for a list without search. |
| `ThemeChoices` from `@mydevstudio/ui/theme-choices` | Options, value and `onValueChange`. Use `variant="swatch"` for colors. The app decides when to save. |
| `PlatformLayout` and `StudioLayout` from their respective `@mydevstudio/ui/platform-layout` and `@mydevstudio/ui/studio-layout` entries | Home link, navigation, footer groups, labels and account actions. |

## State and notifications

Use `ThemeContext` from `@mydevstudio/ui/theme/context` to connect mode and preference controls to a store. Without a provider, the controls keep local state. Use `ThemeScope` to apply those choices to a preview.

For a floating companion, `CompanionLayoutContext` from `@mydevstudio/ui/agent-companion` accepts a layout reader, writer and subscription. For notifications, pass `notification` and `onDismiss` to `NotificationViewport` from `@mydevstudio/ui/toast`. The app decides which events to show and which settings persist.
