import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /thank-you is kept crawlable on purpose: it carries noindex (see
      // app/thank-you/page.tsx) instead of a robots.txt disallow, so Google
      // can actually see that tag. Disallowing the page here as well would
      // stop Googlebot from ever reading it — if the page were indexed
      // before, it could never be seen to apply the noindex tag.
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
