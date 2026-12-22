import type { MetadataRoute } from "next"

// ponytail: per-app legal pages are unlinked on purpose; add them here if you want them indexed.
const paths = ["", "/apps", "/studio", "/contact", "/privacy-policy", "/terms-and-conditions"]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `https://www.devlogs.pro${p}` }))
}
