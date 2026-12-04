import type { Metadata } from "next"
import { Blocks } from "@/components/blocks"
import { JsonLd } from "@/components/json-ld"
import { href, isLocale, languages } from "@/lib/i18n"
import { research } from "@/lib/research"
import { site } from "@/lib/site"

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return {
    title: research.title[lang],
    description: research.summary[lang],
    alternates: { canonical: href(lang, "/research"), languages: languages("/research") },
    openGraph: { images: [{ url: "/research/displacement-per-10000.png", width: 2000, height: 1476 }] },
  }
}

export default async function ResearchPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) return null
  return (
    <article className="project">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: research.subtitle[lang],
          description: research.summary[lang],
          inLanguage: lang,
          url: `${site.url}${href(lang, "/research")}`,
          author: { "@type": "Person", name: site.name[lang], url: `${site.url}/${lang}` },
        }}
      />
      <header className="wrap page-head">
        <p className="eyebrow">{research.title[lang]}</p>
        <h1 className="page-title page-title--long">{research.subtitle[lang]}</h1>
      </header>
      <div className="wrap prose">
        <p className="lead">{research.summary[lang]}</p>
      </div>
      <Blocks blocks={research.blocks} lang={lang} />
    </article>
  )
}
