<!-- Generated from the catalog template, package manifest and declared public exports. Edit the sources and regenerate this catalog. -->

# storybook-app catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup "storybook-app" --package storybook-app --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup '<ExportName>' --package storybook-app`. Pass a result ID to the same command for details. Follow `hasMore` with `--cursor` and control output with `--max-tokens`. Check instructions and source contracts. See the [AI quick start](../../.agents/README.md). See [full CLI usage](../../tools/dev-tools/README.md#token-bounded-repository-lookup).

## Generated package reference

No public package export map or main entry is declared.

| Script               | Command                                                                                                                                                                                                                                                                |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `build`              | `tsc -b && vite build`                                                                                                                                                                                                                                                 |
| `build-storybook`    | `storybook build`                                                                                                                                                                                                                                                      |
| `build-storybook:ui` | `STORYBOOK_SCOPE=ui storybook build`                                                                                                                                                                                                                                   |
| `chromatic`          | `chromatic`                                                                                                                                                                                                                                                            |
| `depcheck`           | `dev-tools check-depcheck --workspace "$PWD"`                                                                                                                                                                                                                          |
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
| `test`               | `vitest run`                                                                                                                                                                                                                                                           |
| `typecheck`          | `tsc -b`                                                                                                                                                                                                                                                               |

| Dependency                   | Declared version | Kind            |
| ---------------------------- | ---------------- | --------------- |
| `@shared/pageforge`          | `workspace:*`    | dependencies    |
| `@shared/runtime`            | `workspace:*`    | dependencies    |
| `@shared/types`              | `workspace:*`    | dependencies    |
| `@shared/ui`                 | `workspace:*`    | dependencies    |
| `react`                      | `19.3.1`         | dependencies    |
| `react-dom`                  | `19.3.1`         | dependencies    |
| `@chromatic-com/storybook`   | `^5.6.1`         | devDependencies |
| `@shared/billing`            | `workspace:*`    | devDependencies |
| `@storybook/addon-a11y`      | `^11.0.7`        | devDependencies |
| `@storybook/addon-vitest`    | `^11.0.7`        | devDependencies |
| `@storybook/react-vite`      | `^11.0.7`        | devDependencies |
| `@tailwindcss/vite`          | `4.3.5`          | devDependencies |
| `@testing-library/react`     | `16.3.3`         | devDependencies |
| `@types/node`                | `26.6.12`        | devDependencies |
| `@types/react`               | `19.3.3`         | devDependencies |
| `@types/react-dom`           | `19.3.0`         | devDependencies |
| `@vitejs/plugin-react`       | `^6.3.1`         | devDependencies |
| `@vitest/browser-playwright` | `5.1.2`          | devDependencies |
| `react-docgen`               | `^8.0.5`         | devDependencies |
| `storybook`                  | `^11.0.7`        | devDependencies |
| `typescript`                 | `7.1.2`          | devDependencies |
| `vite`                       | `^8.4.4`         | devDependencies |
| `vitest`                     | `5.1.2`          | devDependencies |
