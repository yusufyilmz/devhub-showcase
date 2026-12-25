# Shared UI

## When to read

Find a reusable React component, load its styles or check how it works across themes.

`@mystudio/ui` has no runtime workspace dependencies; its tests use the shared devtools Vitest config. Your app supplies routes, translations, session state and storage.

| Task | Start here |
| --- | --- |
| Find an existing control, story or public import | [Component catalog](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#component-index) and [package exports](package.json) |
| Load CSS, diagnose missing utilities or scope a preview theme | [Styling and themes](docs/styling.md) |
| Compare a story with its Figma master or check Code Connect | [Storybook and Code Connect](docs/storybook.md) |
| Build a reusable section or edit a saved page | [Section primitives](../../.agents/skills/using-mystudio-ui/references/CATALOG.md#sections) and [PageForge’s section contract](../../packages/pageforge/docs/section-contract.md) |

## Use it in a Next.js app

The workspace uses TypeScript source for local imports. `pnpm build:public` compiles the npm packages, including the UI JavaScript, declarations and CSS. Run `pnpm test:publish` from the repository root to verify the packaged exports in fresh projects. The [npm guide](docs/npm.md) includes an example. Use React and React DOM 19, Next.js 16 and Tailwind CSS 4. To try the package locally, run `pnpm pack` in the UI directory and install the archive with `pnpm add /path/to/archive.tgz`.

Supply your own image and video URLs. Studio and Storybook load their media from `src/assets` in this repository. The archive excludes that directory, story examples and test helpers.

1. Configure Tailwind CSS 4 with `@tailwindcss/postcss`.
2. Load `@import "@mystudio/ui/foundation.css";` once in the app’s main Tailwind stylesheet. Import that stylesheet in the root layout.
3. Import each component from its [public entry point](package.json). The [styling guide](docs/styling.md) covers document defaults, source detection and theme inheritance.

```tsx
import { Button } from "@mystudio/ui/button";
import { ThemeScopeProvider } from "@mystudio/ui/theme/providers";

export function BidPreview() {
  return (
    <ThemeScopeProvider mode="dark" brand="emerald" appearance={{ spacing: "comfortable" }}>
      <Button type="button">Place bid</Button>
    </ThemeScopeProvider>
  );
}
```

## SEO

`@mystudio/ui/seo` holds what a page tells search engines and assistants:

- `createPageMetadata` builds Next.js metadata, with optional hreflang `languages`.
- `SiteSchema` and `ArticleSchema` render JSON-LD linked by `@id`. `createSiteSchema` and `createArticleSchema` return the same data, and `JsonLd` renders any other schema.org object.
- `createLlmsText` builds the body of an `/llms.txt` route.
- `createShareImage` draws the 1200×630 social image.

Pass only published content: everything here is public.

## Account menu

`ProfileMenu` opens a dropdown by default. Give it the links the account can use and a sign-out callback. Menu items have no individual borders. Use `presentation="panel"` when embedding account details and custom children inside another surface.

```tsx
"use client";

import { ProfileMenu } from "@mystudio/ui/profile-menu";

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
import { SiteLoginScreen } from "@mystudio/ui/site-login";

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
| `FAQList` from `@mystudio/ui/faq-list` | Questions and answers. Keep the page heading and links outside the list. |
| `LibraryPicker` from `@mystudio/ui/library-picker` | Items with stable IDs, titles and previews, plus search and empty-state labels. Use `mode="editor"` for a list without search. |
| `ThemeChoices` from `@mystudio/ui/theme-choices` | Options, value and `onValueChange`. Use `variant="swatch"` for colors. The app decides when to save. |
| `PageProviders` and `PageLayout` from `@mystudio/ui/page-shell` | Theme store, `header`, `footer`, `companion`, effects and skip link words, once in the root layout. |

## State and notifications

Use `ThemeContext` from `@mystudio/ui/theme/context` to connect mode and preference controls to a store. Without a provider, the controls keep local state. Use `ThemeScopeProvider` to apply those choices to a preview.

To theme the page itself, use `@mystudio/ui/theme/document`. Render `themeBootstrapScript({ storageKey, version, fallbackMode, accountTheme })` first in the body, escaping `<`, so saved choices apply before paint. It reads `{ state: { activeMode, themePreferences }, version }` from local storage. On each change, call `applyDocumentTheme(document.documentElement, theme, restore)` with one `restore` object from `readAppearanceRestore`, so removing a choice brings back what the page had. Omit `mode` when another library manages light and dark. `useIsMobile` from `@mystudio/ui/is-mobile` tracks the 768 pixel breakpoint.

For a floating companion, `CompanionLayoutContext` from `@mystudio/ui/agent-companion` accepts a layout reader, writer and subscription. For notifications, wrap the app in `ToastProvider`, call `useToast` to show a message, and pass `notification` and `close` to `ToastViewport`, all from `@mystudio/ui/toast`. The app decides which events to show and which settings persist.

## Theme

`variables/` says what can be set. The other folders use it, so add a setting, value or rule there.

| Folder | Job |
| --- | --- |
| [`variables/`](src/theme/variables/index.ts) | Setting names, values, types, presets and labels. No React |
| [`apply/`](src/theme/apply) | Puts the settings on an element |
| [`provider/`](src/theme/providers/index.ts) | Holds the visitor's choice |
| [`appearance/`](src/theme/appearance/index.ts) | The controls a visitor uses |
| [`demo/`](src/theme/preview) | Demo frames and theme samples that ship with blocks |
| `__mocks__/` | Story and test helpers. Left out of the published package |

## `variables/`

| File | What is in it |
| --- | --- |
| [`options.ts`](src/theme/variables/options.ts) | Every saved setting and its allowed values, grouped like the panel's tabs |
| [`sections.ts`](src/theme/variables/sections.ts) | Which settings the panel shows under each heading |
| [`effects.ts`](src/theme/variables/effects.ts) | Single effect overrides |
| [`presets.ts`](src/theme/variables/presets.ts) | The value of each setting in each theme |
| [`portfolio-themes.ts`](src/theme/variables/portfolio-themes.ts) | Portfolio themes (generated, do not edit) |
| [`preferences.ts`](src/theme/variables/preferences.ts) | Cleaning saved choices and renaming retired values |
| [`attributes.ts`](src/theme/variables/attributes.ts) | Which `data-*` attributes and CSS variables a setting becomes |
| [`update.ts`](src/theme/variables/update.ts) | Changing one or many settings |
| [`labels.ts`](src/theme/variables/labels.ts) | English names |

## `apply/`

| Folder | Job |
| --- | --- |
| [`page/`](src/theme/apply/page/index.ts) | The whole page: before first paint and after each change. Owns the saved record |
| [`scope/`](src/theme/providers/theme-scope/index.ts) | One section, with `ThemeScopeProvider`. Menus and popovers read its context to keep the theme |

## `provider/`

`ThemeProvider`, the store and `useAppearance`. [`labels/`](src/theme/providers/labels) holds the translated text and hidden settings of the controls.

## `appearance/`

| File | Job |
| --- | --- |
| `AppearanceOptions.tsx` | The panel bound to the saved preferences |
| `ControlledAppearanceOptions.tsx` | The panel with values from the host |
| `AppearanceToolbar.tsx`, `AppearanceSteps.tsx`, `categories.ts`, `search.ts` | Search, tabs and layout of the panel |
| `PreferenceField.tsx`, `ModeField.tsx`, `EffectOverrides.tsx` | The control for one setting |
| `AppearanceDialog.tsx`, `AppearanceCustomizer.tsx` | The panel in a dialog, or beside a preview |
| [`pickers/`](src/theme/pickers/index.ts) | Palette, color and portfolio theme pickers |

Portfolio editor controls live in PageForge, under `editor/portfolio/appearance`.
