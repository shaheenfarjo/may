import Image from "next/image"
import Link from "next/link"
import { JsonLd } from "@/components/json-ld"
import { href, isLocale, ui } from "@/lib/i18n"
import { projects } from "@/lib/projects"
import { personSchema } from "@/lib/schema"
import { intro } from "@/lib/site"

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) return null
  return (
    <>
      <JsonLd data={personSchema(lang)} />
      <section className="wrap hero" aria-labelledby="intro">
        <h1 id="intro" className="hero__text">
          {intro[lang]}
        </h1>
      </section>

      <section className="wrap" id="work" aria-labelledby="work-label">
        <h2 id="work-label" className="eyebrow">
          {ui.selectedWork[lang]}
        </h2>
        <ol className="work-list">
          {projects.map((p, i) => {
            const body = (
              <>
                <div className="work-card__media">
                  <Image
                    src={p.cover.src}
                    alt={p.cover.alt[lang]}
                    width={p.cover.width}
                    height={p.cover.height}
                    sizes={i === 0 ? "(max-width: 900px) 100vw, 1200px" : "(max-width: 900px) 100vw, 600px"}
                    priority={i === 0}
                  />
                </div>
                <div className="work-card__meta">
                  <span className="work-card__index">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="work-card__title">{p.title[lang]}</h3>
                  <p className="work-card__type">{p.type[lang]}</p>
                  <p className="work-card__year">
                    <bdi>{p.year}</bdi>
                  </p>
                </div>
                {p.summary ? <p className="work-card__summary">{p.summary[lang]}</p> : null}
              </>
            )
            return (
              <li key={p.slug} className={`work-card${i === 0 ? " work-card--lead" : ""}`}>
                {p.blocks?.length ? (
                  <Link href={href(lang, `/work/${p.slug}`)} className="work-card__link">
                    {body}
                  </Link>
                ) : (
                  body
                )}
              </li>
            )
          })}
        </ol>
      </section>
    </>
  )
}
