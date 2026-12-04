import type { Locale } from "@/lib/i18n"
import { profiles, site } from "@/lib/site"

export const personSchema = (lang: Locale) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name[lang],
  alternateName: site.name[lang === "en" ? "ar" : "en"],
  url: `${site.url}/${lang}`,
  email: `mailto:${site.email}`,
  jobTitle: lang === "en" ? "Architecture Student" : "طالب عمارة",
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Technology, Iraq" },
  address: { "@type": "PostalAddress", addressLocality: "Baghdad", addressCountry: "IQ" },
  sameAs: profiles().map((s) => s.href),
})
