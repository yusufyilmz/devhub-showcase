# Marketplace layout

The locale root sets the document language, metadata, and theme providers. Each route family then renders one `PageLayout` from `app/layout/page/page-layout.tsx`.

| Route family | Boundary | Shell |
| --- | --- | --- |
| Home, catalog, auctions, listing policy, storefronts, and member account | `app/[locale]/(marketplace)/layout.tsx` | Sticky header, one main landmark, and an in-flow footer |
| Sign-in | `app/[locale]/sign-in/layout.tsx` | Compact header with the wordmark, locale and theme controls, and the login form in main |
| Admin review | `app/[locale]/admin/layout.tsx` | Compact header with account controls and review navigation within main. Each page enforces its own review scope. |

The route group leaves public URLs intact. The legacy `?lot=` URL and canonical auction details share the marketplace shell. A future standalone immersive auction layout can use the `immersive` variant with compact chrome and an unobstructed content area. Route handlers and OAuth callbacks return responses directly.

`PageLayout` supplies the skip-link target and an expanding `main` in a viewport-height flex column. It defaults to full width, so a screen can mix full-width sections and constrained content. Use `width="content"` for a uniformly constrained layout. `ShellLayout` supplies spacing, the page heading, and page-specific actions inside main.

The header uses the current URL for active navigation and locale switching, which preserves the query string and stays current during client navigation. From the large breakpoint up, marketplace pages show a search field and a category link row in that same header. Smaller widths keep a search button and the category links in the navigation menu. Compact sign-in and admin shells omit both. Header links use the approved auction feed and listing policy categories. The legacy lot continues to link to its pilot catalog. Members get a selling entry and an account slot populated from a verified server session. Staff shortcuts in that slot follow the same repository scopes as their destinations. MT-068 can replace the existing account controls through the `account` slot. MT-070 can populate the `notifications` slot.

The footer links to the live auction feed, category filters, and listing policy in English and Turkish. Standalone About, auction help, contact, trust and safety, Terms, and Privacy/KVKK links await published destinations. The listing policy is the current seller resource.

## DevHub Showcase attribution

Ported from [DevHub Showcase at `b3af8f0f78d1ce22abf97742af53e00e130e7c60`](https://github.com/yusufyilmz/devhub-showcase/tree/b3af8f0f78d1ce22abf97742af53e00e130e7c60/packages/ui/src/navigation).

| Upstream source | Mezatonline adaptation |
| --- | --- |
| `navigation/page-header/PageHeader.tsx` and `styles.ts` | Page heading and supporting text in `components/page-header.tsx`, with a semantic `h1`, local typography, and wrapping copy |
| `navigation/header/Header.tsx` and `styles.ts` | Branded header branch with its brand, link list, action area, and responsive Radix menu. Marketplace search and categories use local shadcn components and Next links. |
| `navigation/footer/Footer.tsx` and `styles.ts` | Platform footer branch with its brand, description and grouped navigation, styled with marketplace tokens and localized route data |

The port uses local shadcn and Radix primitives, theme tokens and locale messages in place of DevHub's portfolio navbar, config, and chrome stylesheet. The source is MIT licensed.

```text
MIT License

Copyright (c) 2024 Yusuf Yılmaz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
