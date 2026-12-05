import type { Metadata } from "next"
import Image from "next/image"
import { JsonLd } from "@/components/json-ld"
import { href, isLocale, languages, type Locale, type T, ui } from "@/lib/i18n"
import { personSchema } from "@/lib/schema"
import { about, profiles, site } from "@/lib/site"

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return {
    title: ui.about[lang],
    description: `${site.name[lang]}: ${ui.aboutDescription[lang]}`,
    alternates: { canonical: href(lang, "/about"), languages: languages("/about") },
  }
}

function Entries({ items, lang }: { items: { period: T; title: T; detail?: T }[]; lang: Locale }) {
  return (
    <ul className="cv-list">
      {items.map((item) => (
        <li key={item.title.en}>
          <span className="cv-list__period">{item.period[lang]}</span>
          <span>
            <strong>{item.title[lang]}</strong>
            {item.detail ? <span className="cv-list__detail">{item.detail[lang]}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) return null
  return (
    <>
      <JsonLd data={personSchema(lang)} />
      <header className="wrap page-head">
        <p className="eyebrow">{ui.about[lang]}</p>
        <h1 className="page-title">{site.name[lang]}</h1>
      </header>

      <div className="wrap about">
        <div className="prose">
          {site.portrait ? (
            <Image
              className="portrait"
              src={site.portrait.src}
              width={site.portrait.width}
              height={site.portrait.height}
              alt={ui.portraitAlt[lang]}
              sizes="(max-width: 900px) 60vw, 320px"
              priority
            />
          ) : null}
          {about.bio.map((p, i) => (
            <p key={i} className={i === 0 ? "lead" : undefined}>
              {p[lang]}
            </p>
          ))}
          {site.cvPath || site.portfolioPath ? (
            <p className="button-row">
              {site.cvPath ? (
                <a className="button" href={site.cvPath[lang]} download>
                  {ui.cv[lang]}
                </a>
              ) : null}
              {site.portfolioPath ? (
                <a className="button" href={site.portfolioPath} download>
                  {ui.portfolio[lang]}
                </a>
              ) : null}
            </p>
          ) : null}
          <p className="muted">
            {ui.portfolioFull[lang]} <a href={`mailto:${site.email}`} dir="ltr">{site.email}</a>
          </p>
        </div>

        <div className="cv">
          <section aria-labelledby="education">
            <h2 id="education" className="eyebrow">
              {ui.education[lang]}
            </h2>
            <Entries items={about.education} lang={lang} />
          </section>
          <section aria-labelledby="experience">
            <h2 id="experience" className="eyebrow">
              {ui.experience[lang]}
            </h2>
            <Entries items={about.experience} lang={lang} />
          </section>
          <section aria-labelledby="tools">
            <h2 id="tools" className="eyebrow">
              {ui.tools[lang]}
            </h2>
            <p dir="ltr" className="tools">{about.tools.join(" · ")}</p>
          </section>
        </div>
      </div>

      <section className="wrap contact" id="contact" aria-labelledby="contact-label">
        <h2 id="contact-label" className="eyebrow">
          {ui.contact[lang]}
        </h2>
        <p className="contact__line" dir="ltr">
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <ul className="inline-list">
          {profiles().map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label[lang]}
                <span className="visually-hidden"> {ui.newTab[lang]}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
