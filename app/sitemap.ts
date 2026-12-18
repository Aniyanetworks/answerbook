import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { caseStudies } from "@/lib/caseStudies";
import { siteConfig } from "@/lib/config";

const staticRoutes = [
  "",
  "/hvac-ontario",
  "/appliance-repair-ontario",
  "/plumbing-ontario",
  "/proof",
  "/blog",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  // No lastModified here: we don't track a real per-page edit date, and a
  // frozen build timestamp applied to every URL is worse than omitting it —
  // Google only trusts lastmod when it's consistently accurate, and "every
  // page changed on the same day" on every deploy isn't that.
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  // One entry per case study in lib/caseStudies.ts — new case studies appear
  // here automatically, no manual route list to keep in sync.
  const caseStudyEntries: MetadataRoute.Sitemap = caseStudies.map((cs) => ({
    url: `${siteConfig.url}/case-study/${cs.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...caseStudyEntries, ...postEntries];
}
