import Link from "next/link"
import { LocaleSwitch } from "@/components/locale-switch"
import { href, type Locale, ui } from "@/lib/i18n"
import { site } from "@/lib/site"

export function SiteHeader({ lang }: { lang: Locale }) {
  const nav = [
    { to: href(lang, "/#work"), label: ui.work[lang] },
    { to: href(lang, "/research"), label: ui.research[lang] },
    { to: href(lang, "/about"), label: ui.about[lang] },
    { to: href(lang, "/about#contact"), label: ui.contact[lang] },
  ]
  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link href={href(lang)} className="site-header__name">
          {site.name[lang]}
        </Link>
        <nav aria-label={ui.primary[lang]}>
          <ul className="site-nav">
            {nav.map((item) => (
              <li key={item.to}>
                <Link href={item.to}>{item.label}</Link>
              </li>
            ))}
            <li>
              <LocaleSwitch lang={lang} />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
