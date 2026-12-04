import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Figure } from "@/components/figure"
import { JsonLd } from "@/components/json-ld"
import { href, isLocale, languages, type Locale, locales, ui } from "@/lib/i18n"
import { caseStudies, getProject, type Project } from "@/lib/projects"
import { site } from "@/lib/site"

type Props = { params: Promise<{ lang: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((lang) => caseStudies.map((p) => ({ lang, slug: p.slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  const project = getProject(slug)
  if (!project || !isLocale(lang)) return {}
  const path = `/work/${project.slug}`
  const description = project.summary?.[lang]
  return {
    title: project.title[lang],
    description,
    alternates: { canonical: href(lang, path), languages: languages(path) },
    openGraph: {
      type: "article",
      url: href(lang, path),
      title: `${project.title[lang]} · ${site.name[lang]}`,
      description,
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height, alt: project.cover.alt[lang] }],
    },
    twitter: { card: "summary_large_image", images: [project.cover.src] },
  }
}

function factRows(p: Project, lang: Locale) {
  const rows: { label: string; value: string }[] = []
  if (p.location) rows.push({ label: ui.location[lang], value: p.location[lang] })
  rows.push({ label: ui.year[lang], value: p.year })
  if (p.status) rows.push({ label: ui.status[lang], value: p.status[lang] })
  const c = p.credits ?? {}
  if (c.course) rows.push({ label: ui.course[lang], value: c.course[lang] })
  if (c.tutor) rows.push({ label: ui.tutor[lang], value: c.tutor[lang] })
  if (c.team) rows.push({ label: ui.team[lang], value: c.team[lang] })
  if (c.role) rows.push({ label: ui.role[lang], value: c.role[lang] })
  p.facts?.forEach((f) => rows.push({ label: f.label[lang], value: f.value[lang] }))
  return rows
}

const area = (v: string, lang: Locale) => (lang === "ar" ? v.replace("m²", "م²") : v)

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params
  const project = getProject(slug)
  if (!project || !isLocale(lang)) notFound()

  const index = caseStudies.findIndex((p) => p.slug === project.slug)
  const next = caseStudies.length > 1 ? caseStudies[(index + 1) % caseStudies.length] : null

  return (
    <article className="project">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${project.title[lang]}: ${project.subtitle[lang]}`,
          description: project.summary?.[lang],
          inLanguage: lang,
          image: `${site.url}${project.cover.src}`,
          url: `${site.url}${href(lang, `/work/${project.slug}`)}`,
          creator: { "@type": "Person", name: site.name[lang], url: `${site.url}/${lang}` },
          locationCreated: project.location?.[lang],
          dateCreated: project.year.slice(0, 4),
        }}
      />

      <header className="wrap page-head">
        <p className="eyebrow">{project.type[lang]}</p>
        <h1 className="page-title">{project.title[lang]}</h1>
        <p className="page-subtitle">{project.subtitle[lang]}</p>
      </header>

      <div className="wrap-wide">
        <Figure image={project.cover} lang={lang} sizes="100vw" priority />
      </div>

      <div className="wrap project__intro">
        {project.summary ? <p className="lead">{project.summary[lang]}</p> : null}
        <dl className="facts">
          {factRows(project, lang).map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                <bdi>{f.value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {project.blocks?.map((block, i) => {
        switch (block.kind) {
          case "text":
            return (
              <section key={i} className="wrap prose">
                <h2>{block.heading[lang]}</h2>
                {block.body.map((para, j) => (
                  <p key={j}>{para[lang]}</p>
                ))}
              </section>
            )
          case "image":
            return (
              <div key={i} className={block.wide ? "wrap-wide" : "wrap"}>
                <Figure image={block.image} lang={lang} sizes={block.wide ? "100vw" : "(max-width: 1200px) 100vw, 1200px"} />
              </div>
            )
          case "pair":
            return (
              <div key={i} className="wrap pair">
                {block.images.map((img) => (
                  <Figure key={img.src} image={img} lang={lang} sizes="(max-width: 900px) 100vw, 600px" />
                ))}
              </div>
            )
          case "list":
            return (
              <section key={i} className="wrap prose">
                <h2>{block.heading[lang]}</h2>
                {block.intro ? <p>{block.intro[lang]}</p> : null}
                <ul className="spec-list">
                  {block.items.map((item) => (
                    <li key={item.label.en}>
                      <span>
                        {item.swatch ? <span className="swatch" style={{ background: item.swatch }} aria-hidden="true" /> : null}
                        {item.label[lang]}
                      </span>
                      <span className="num">{area(item.value, lang)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )
        }
      })}

      <nav className="wrap project__foot" aria-label={ui.projectNav[lang]}>
        <Link href={href(lang, "/#work")}>
          <span aria-hidden="true" className="arrow-back">←</span> {ui.allWork[lang]}
        </Link>
        {next ? (
          <Link href={href(lang, `/work/${next.slug}`)}>
            {ui.next[lang]}: {next.title[lang]} <span aria-hidden="true" className="arrow-fwd">→</span>
          </Link>
        ) : null}
      </nav>
    </article>
  )
}
