import type { Metadata, Viewport } from "next"
import { notFound } from "next/navigation"
import { Analytics } from "@vercel/analytics/next"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { fontClasses } from "@/lib/fonts"
import { dir, htmlLang, isLocale, languages, locales, ogLocale, ui } from "@/lib/i18n"
import { site } from "@/lib/site"
import "../tokens.css"
import "../globals.css"

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  return {
    metadataBase: new URL(site.url),
    title: { default: site.title[lang], template: `%s · ${site.name[lang]}` },
    description: site.description[lang],
    applicationName: site.name[lang],
    authors: [{ name: site.name.en, url: site.url }],
    creator: site.name.en,
    keywords: [site.name.en, site.name.ar, "architecture portfolio", "architecture student", "University of Technology", "Baghdad", "Iraq", "INBAT"],
    alternates: { canonical: `/${lang}`, languages: languages() },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      siteName: site.name[lang],
      title: site.title[lang],
      description: site.description[lang],
      locale: ogLocale(lang),
      alternateLocale: locales.filter((l) => l !== lang).map(ogLocale),
      images: [{ url: "/work/inbat/overall-east.jpg", width: 2400, height: 1500 }],
    },
    twitter: { card: "summary_large_image", title: site.title[lang], description: site.description[lang], images: ["/work/inbat/overall-east.jpg"] },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  }
}

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" }

export default async function LocaleLayout({ children, params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return (
    <html lang={htmlLang(lang)} dir={dir(lang)} className={fontClasses}>
      <body>
        <a href="#main" className="skip-link">
          {ui.skip[lang]}
        </a>
        <SiteHeader lang={lang} />
        <main id="main">{children}</main>
        <SiteFooter lang={lang} />
        <Analytics />
      </body>
    </html>
  )
}
