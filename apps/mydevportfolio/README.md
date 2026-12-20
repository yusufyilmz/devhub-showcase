# MyDevPortfolio

Use this Next.js app to edit a portfolio and prepare its PDF CV. [Studio](../my-dev-studio/README.md) keeps the public site, CV, chat, assets, aliases, managed portfolios, PageForge sites and original editor. Both apps use the same Supabase project per environment. Each verifies its own session.

## Run locally

From the repository root, use the Node version in `.nvmrc` and the pinned pnpm version. Run `pnpm install --frozen-lockfile`, then choose a command.

| Command | Result |
| --- | --- |
| `pnpm dev:mydevportfolio` | [MyDevPortfolio](http://127.0.0.1:3002/) with [Turkish](http://127.0.0.1:3002/tr) and three fictional examples |
| `pnpm dev:studio` | [Studio](http://127.0.0.1:3001/) on its original port |
| `pnpm dev:both` | Both development servers |
| `pnpm build:mydevportfolio` or `pnpm build:studio` | One production build in that workspace's `.next` directory |

Browsing examples needs no credentials. For sign-in, follow the [local database instructions](../../README.md#local-database-commands). Copy [.env.example](.env.example) to `.env.local` in this directory if that file does not exist. Set the same local Supabase URL and publishable key as Studio. Use the exact configured authoring origin in your browser. Allow [the callback](http://127.0.0.1:3002/auth/callback) on the disposable auth project before testing Google. Keep Studio's callbacks. Password-protected publishing requires the same server-only publication secret in both apps. Enable scheduling only when the Studio worker is configured.

## Authoring

[Start](http://127.0.0.1:3002/start) opens the confirmed owner's draft or first-time setup. Choose a layout and enter a name, professional title and username. Optionally review a portfolio JSON document up to 250,000 bytes before applying selected fields. Use Studio for provider-assisted CV extraction and managed tools. A private save checks the owner and revision. Review the website and PDF before confirming publication. Editing an already published portfolio leaves its live snapshots unchanged until another explicit publication.

The [host contract](../../docs/reference/mydevportfolio.md) documents route ownership, fallback and alias behavior. No Studio handoff is installed. If this app stops, sign in directly to Studio and open the existing editor. Do not copy sessions or share tokens in URLs.

## Verify

Run `pnpm --filter mydevportfolio typecheck` and `pnpm --filter mydevportfolio test`. For [browser tests](../../docs/testing/manual-testing.md#mydevportfolio), install Chromium and build with the isolated fixture environment. The two apps run on different hostnames. The fixture service on port 3101 is shared with Studio's browser suite, so run those suites separately.

```sh
pnpm exec playwright install chromium
pnpm --filter mydevportfolio build:e2e
pnpm test:e2e:mydevportfolio
pnpm --filter my-dev-studio build:e2e
MYDEVPORTFOLIO_COMPAT=1 pnpm test:e2e:mydevportfolio
```

The fixture service uses fictional accounts. The authoring host uses 127.0.0.1 on port 3102. The combined suite runs Studio on localhost ports 3100 and 3103 with the builder enabled and disabled respectively. A fixture session is independent of Google OAuth or live Supabase verification.

## Preview

Use a separate preview project rooted at `apps/mydevportfolio`. Set both origins to explicit HTTPS origins, use an isolated Supabase project, allow its exact authoring callback and configure the hosted Redis REST URL and token. Keep production credentials and aliases out of previews. [Preview configuration](vercel.json) disables automatic main deployments. Studio retains its migration directory and scheduled jobs.
