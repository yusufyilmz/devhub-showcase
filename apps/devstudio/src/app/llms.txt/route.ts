import { urls } from "@internal/config";
import { listPageForgePublicPaths } from "@internal/lib/services/pageforge-releases";
import { listPublishedPortfolioLinks } from "@internal/lib/services/published-profile";
import { createLlmsText } from "@mystudio/ui/seo";

import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";
import { publicSitePath } from "@/features/pageforge/routes";
import { homeLanguageUrls, platformSeo } from "@/features/site/services/get-site";

// Like the sitemap: no build-time database snapshot or stale entries after unpublishing.
export const dynamic = "force-dynamic";

export async function GET() {
  const [profiles, sites] = await Promise.all([
    listPublishedPortfolioLinks(),
    isPageForgeEnabled() ? listPageForgePublicPaths() : [],
  ]);
  const page = (title: string, path: string) => ({
    title,
    url: new URL(path, urls.studio.siteUrl()).href,
  });
  const body = createLlmsText({
    sections: [
      {
        links: [
          { title: "Home", url: homeLanguageUrls.en },
          { title: "Ana sayfa", url: homeLanguageUrls.tr },
          page("Privacy", "/auth/privacy"),
          page("Terms", "/auth/terms"),
        ],
        title: "Pages",
      },
      {
        links: sites.map(({ handle, path }) =>
          page(path ? `${handle}/${path}` : handle, publicSitePath(handle, path)),
        ),
        title: "Websites",
      },
      {
        links: profiles.map(({ username }) => ({
          title: username,
          url: urls.studio.portfolioUrl(username),
        })),
        title: "Portfolios",
      },
    ],
    summary: platformSeo.description,
    title: platformSeo.name,
  });
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
