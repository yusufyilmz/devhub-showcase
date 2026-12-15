<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# storybook-app catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "storybook-app" --package storybook-app --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package storybook-app`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

## Generated package reference

No public package export map or main entry is declared.

| Script               | Command                                                                                                                                                                                                                                                                |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `build`              | `tsc -b && vite build`                                                                                                                                                                                                                                                 |
| `build-storybook`    | `storybook build`                                                                                                                                                                                                                                                      |
| `build-storybook:ui` | `STORYBOOK_SCOPE=ui storybook build`                                                                                                                                                                                                                                   |
| `chromatic`          | `chromatic`                                                                                                                                                                                                                                                            |
| `dev`                | `vite`                                                                                                                                                                                                                                                                 |
| `format`             | `biome format --write .`                                                                                                                                                                                                                                               |
| `format:check`       | `biome format .`                                                                                                                                                                                                                                                       |
| `lint`               | `biome lint .`                                                                                                                                                                                                                                                         |
| `lint:check`         | `biome lint .`                                                                                                                                                                                                                                                         |
| `lint:fix`           | `biome lint --write .`                                                                                                                                                                                                                                                 |
| `preview`            | `vite preview`                                                                                                                                                                                                                                                         |
| `start`              | `pnpm storybook`                                                                                                                                                                                                                                                       |
| `storybook`          | `STORYBOOK_SCOPE=combined storybook dev -p 6006`                                                                                                                                                                                                                       |
| `storybook:clean`    | `node -e "const fs=require('node:fs'); for (const path of ['node_modules/.cache','node_modules/.vite']) fs.rmSync(path,{recursive:true,force:true})"`                                                                                                                  |
| `storybook:kill`     | `node -e "const {execSync}=require('node:child_process'); let ids=''; try { ids=execSync('lsof -nP -tiTCP:6006 -sTCP:LISTEN',{encoding:'utf8'}).trim(); } catch {} for (const id of ids.split(/\s+/).filter(Boolean)) { try { process.kill(Number(id)); } catch {} }"` |
| `storybook:old`      | `STORYBOOK_SCOPE=old storybook dev -p 6007`                                                                                                                                                                                                                            |
| `test`               | `vitest run`                                                                                                                                                                                                                                                           |
| `typecheck`          | `tsc -b`                                                                                                                                                                                                                                                               |

| Dependency                   | Declared version | Kind            |
| ---------------------------- | ---------------- | --------------- |
| `@shared/billing`            | `workspace:*`    | dependencies    |
| `@shared/config`             | `workspace:*`    | dependencies    |
| `@shared/pageforge`          | `workspace:*`    | dependencies    |
| `@shared/runtime`            | `workspace:*`    | dependencies    |
| `@shared/theme`              | `workspace:*`    | dependencies    |
| `@shared/types`              | `workspace:*`    | dependencies    |
| `@shared/ui`                 | `workspace:*`    | dependencies    |
| `@shared/ui_old`             | `workspace:*`    | dependencies    |
| `react`                      | `19.3.1`         | dependencies    |
| `react-dom`                  | `19.3.1`         | dependencies    |
| `@chromatic-com/storybook`   | `^5.6.1`         | devDependencies |
| `@storybook/addon-a11y`      | `^11.0.2`        | devDependencies |
| `@storybook/addon-vitest`    | `^11.0.2`        | devDependencies |
| `@storybook/react-vite`      | `^11.0.2`        | devDependencies |
| `@tailwindcss/vite`          | `4.3.5`          | devDependencies |
| `@testing-library/react`     | `16.3.3`         | devDependencies |
| `@types/node`                | `26.6.6`         | devDependencies |
| `@types/react`               | `19.3.0`         | devDependencies |
| `@types/react-dom`           | `19.3.0`         | devDependencies |
| `@vitejs/plugin-react`       | `^6.3.1`         | devDependencies |
| `@vitest/browser-playwright` | `5.1.1`          | devDependencies |
| `react-docgen`               | `^8.0.2`         | devDependencies |
| `storybook`                  | `^11.0.2`        | devDependencies |
| `typescript`                 | `7.0.2`          | devDependencies |
| `vite`                       | `^8.4.1`         | devDependencies |
| `vitest`                     | `5.1.1`          | devDependencies |
