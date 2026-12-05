import type { MetadataRoute } from "next"
import { languages, locales } from "@/lib/i18n"
import { caseStudies } from "@/lib/projects"
import { site } from "@/lib/site"

const abs = (m: Record<string, string>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, `${site.url}${v}`]))

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1 },
    { path: "/research", priority: 0.8 },
    { path: "/about", priority: 0.8 },
    ...caseStudies.map((p) => ({ path: `/work/${p.slug}`, priority: 0.9 })),
  ]
  return paths.flatMap(({ path, priority }) =>
    locales.map((l) => ({
      url: `${site.url}/${l}${path}`,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: abs(languages(path)) },
    })),
  )
}
