<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# @shared/ui-v2 catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "ui-v2" --package @shared/ui-v2 --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/ui-v2`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

## Generated package reference

| Import                            | Source / condition                                                                | Declared symbols                                                                                                                                           |
| --------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@shared/ui-v2/content-text`      | `./src/typography/content-text/index.ts`                                          | `ContentText`, `type ContentTextProps`                                                                                                                     |
| `@shared/ui-v2/eyebrow`           | `./src/typography/eyebrow/index.ts`                                               | `Eyebrow`, `eyebrowClass`                                                                                                                                  |
| `@shared/ui-v2/foundation.css`    | `default: ./src/styles/foundation.css`, `types: ./src/styles/foundation.css.d.ts` | —                                                                                                                                                          |
| `@shared/ui-v2/icons`             | `./src/icons/index.ts`                                                            | —                                                                                                                                                          |
| `@shared/ui-v2/motion`            | `./src/motion/index.ts`                                                           | `motionDurations`, `motionEasings`, `resolveMotion`, `type MotionPreference`, `type MotionPreferenceInput`                                                 |
| `@shared/ui-v2/motion-preference` | `./src/motion/useMotionPreference.ts`                                             | `useMotionPreference`                                                                                                                                      |
| `@shared/ui-v2/motion-presence`   | `./src/motion/presence/index.ts`                                                  | `MotionPresence`, `type MotionPresenceProps`                                                                                                               |
| `@shared/ui-v2/motion.css`        | `default: ./src/motion/motion.css`, `types: ./src/motion/motion.css.d.ts`         | —                                                                                                                                                          |
| `@shared/ui-v2/page-heading`      | `./src/typography/page-heading/index.ts`                                          | `PageHeading`, `type PageHeadingContent`, `type PageHeadingProps`, `type PageHeadingRole`                                                                  |
| `@shared/ui-v2/section-heading`   | `./src/typography/section-heading/index.ts`                                       | `SectionHeading`, `type SectionHeadingLevel`, `type SectionHeadingProps`, `type SectionHeadingVariant`                                                     |
| `@shared/ui-v2/theme-scope`       | `./src/theme/theme-scope/index.ts`                                                | `ThemeScope`, `type ThemeScopeAppearance`, `type ThemeScopeBrand`, `type ThemeScopeMode`, `type ThemeScopeProps`, `useThemeScope`                          |
| `@shared/ui-v2/typography`        | `./src/typography/typography/index.ts`                                            | `Body1`, `Body2`, `Caption`, `Heading1`, `Heading2`, `Heading3`, `Heading4`, `Heading5`, `Heading6`, `Lead`, `Muted`, `Typography`, `type TypographyProps` |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script      | Command        |
| ----------- | -------------- |
| `test`      | `vitest run`   |
| `typecheck` | `tsc --noEmit` |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@shared/config`            | `workspace:*`    | dependencies    |
| `@shared/runtime`           | `workspace:*`    | dependencies    |
| `@shared/theme`             | `workspace:*`    | dependencies    |
| `class-variance-authority`  | `^0.7.1`         | dependencies    |
| `cn`                        | `^0.5.2`         | dependencies    |
| `framer-motion`             | `^14.14.0`       | dependencies    |
| `lucide-react`              | `^1.86.0`        | dependencies    |
| `react`                     | `19.3.1`         | dependencies    |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@storybook/react-vite`     | `^11.0.2`        | devDependencies |
| `@tailwindcss/node`         | `4.3.5`          | devDependencies |
| `@testing-library/react`    | `16.3.3`         | devDependencies |
| `@types/jsdom`              | `30.0.0`         | devDependencies |
| `@types/react`              | `19.3.0`         | devDependencies |
| `@types/react-dom`          | `19.3.0`         | devDependencies |
| `jsdom`                     | `31.0.1`         | devDependencies |
| `react-dom`                 | `19.3.1`         | devDependencies |
| `storybook`                 | `^11.0.2`        | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
| `vitest`                    | `5.1.1`          | devDependencies |
