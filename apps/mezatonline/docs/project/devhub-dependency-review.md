# DevHub Showcase dependency review

MT-002 compares [DevHub Showcase at `78f094f`](https://github.com/yusufyilmz/devhub-showcase/tree/78f094f) with the Mezatonline pilot. Both projects use private workspace packages. Mezatonline builds from its own source, lockfile, and Supabase project.

| Area | DevHub Showcase | Mezatonline |
| --- | --- | --- |
| UI | `@mezatonline/ui` provides shared controls, layouts, and CSS entry points for multiple apps. | The auction and sign-in screens import individual `@mezatonline/ui/components/*` exports. The local UI package uses Radix, React, and Tailwind and has local `@mezatonline/runtime` and `@mezatonline/utils` dependencies. |
| Theme | `@mezatonline/ui/theme` exports the provider, toggle, brands, and spacing styles. The foundation stylesheet scans DevHub application and package paths. | The root layout mounts `ThemeProvider` from the local UI package. `next-themes` stores appearance mode, and the local appearance configuration stores palette and radius independently. The styles scan the local UI source. |
| Auth | `@mezatonline/auth` uses `@shared/config`, `@mezatonline/env`, Next.js, React, Zod, and the Supabase clients. It exposes handlers, client factories, middleware, and providers. | The workspace package has local handlers and confirmed-user checks without the DevHub configuration dependency. The pilot routes currently use `@mezatonline/supabase` for their cookie-bound sessions. |
| Supabase | The server client and session-refresh code live in `@mezatonline/auth/server` and `@mezatonline/auth/middleware`. | The local `@mezatonline/supabase` package wraps `@supabase/ssr` and `@supabase/supabase-js` with `@mezatonline/env` configuration. The root proxy refreshes sessions, and the repositories own table and RPC access. |

Keep palette and appearance work in the local UI package for MT-003. Keep the root app's imports on the existing component exports for MT-004. Preserve the split between auth handlers, cookie sessions, and auction RPCs when adding identity features.

The reviewed upstream repository has an [MIT license](https://github.com/yusufyilmz/devhub-showcase/blob/78f094f/LICENSE). Mezatonline has no tracked DevHub notice file at the reviewed revision. Preserve upstream attribution in any subsequent source port and record its source revision.
