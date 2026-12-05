import { type Locale, ui } from "@/lib/i18n"
import { profiles, site } from "@/lib/site"

export function SiteFooter({ lang }: { lang: Locale }) {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <p>
          © {new Date().getFullYear()} {site.name[lang]}
        </p>
        <ul className="inline-list">
          <li>
            <a href={`mailto:${site.email}`}>{ui.email[lang]}</a>
          </li>
          {profiles().map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label[lang]}
                <span className="visually-hidden"> {ui.newTab[lang]}</span>
              </a>
            </li>
          ))}
        </ul>
        <p>{site.location[lang]}</p>
      </div>
      <div className="wrap site-footer__legal">
        <p>{ui.rights[lang]}</p>
        <p>{ui.privacy[lang]}</p>
      </div>
    </footer>
  )
}
