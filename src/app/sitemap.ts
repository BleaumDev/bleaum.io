import type { MetadataRoute } from "next"
import { getAllBlogsFrontmatter } from "@/lib/markdown"
import { page_routes } from "@/lib/routes-config"
import { SITE_URL } from "@/lib/site"
import { toISODate } from "@/lib/utils"

// Every public page. Add a new page here. /help/guide/* is left out on purpose: no nav links to it and its pages
// share one title and description.
const pages = [
  "/",
  "/grow/point-of-sale",
  "/grow/ecommerce",
  "/grow/marketing",
  "/grow/payments",
  "/grow/delivery",
  "/operations/inventory-management",
  "/operations/automated-compliance",
  "/operations/integrations",
  "/operations/reporting-analytics",
  "/resources/industries",
  "/resources/refer",
  "/resources/sops",
  "/resources/sops/checklists",
  "/company/about",
  "/company/careers",
  "/support",
  "/demo",
  "/partners",
  "/blog",
  "/privacy",
  "/terms",
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllBlogsFrontmatter()
  return [
    ...pages.map((p) => ({ url: SITE_URL + (p === "/" ? "" : p) })),
    ...page_routes.map((r) => ({ url: SITE_URL + r.href })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: toISODate(p.date) })),
  ]
}
