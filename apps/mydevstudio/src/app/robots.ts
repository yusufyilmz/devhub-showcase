import type { MetadataRoute } from "next";

import { urls } from "@internal/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      allow: ["/", "/auth/privacy$", "/auth/terms$"],
      disallow: [
        "/studio$",
        "/studio/",
        "/admin$",
        "/admin/",
        "/api/",
        "/auth/",
        "/*/edit",
        "/portfolios/",
        "/*/cv.pdf",
      ],
      userAgent: "*",
    },
    sitemap: `${urls.studio.siteUrl().toString()}/sitemap.xml`,
  };
}

export const dynamic = "force-dynamic";
