import { Figure } from "@/components/figure"
import type { Locale } from "@/lib/i18n"
import type { Block } from "@/lib/projects"

const area = (v: string, lang: Locale) => (lang === "ar" ? v.replace("m²", "م²") : v)

// Renders the content blocks shared by project and research pages.
export function Blocks({ blocks, lang }: { blocks: Block[]; lang: Locale }) {
  return blocks.map((block, i) => {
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
          <div key={i} className={block.wide ? "wrap-wide" : block.narrow ? "wrap narrow" : "wrap"}>
            <Figure
              image={block.image}
              lang={lang}
              sizes={block.wide ? "100vw" : block.narrow ? "(max-width: 700px) 100vw, 680px" : "(max-width: 1200px) 100vw, 1200px"}
            />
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
      case "bullets":
        return (
          <section key={i} className="wrap prose">
            <h2>{block.heading[lang]}</h2>
            <ul className="bullets">
              {block.items.map((item) => (
                <li key={item.en}>{item[lang]}</li>
              ))}
            </ul>
          </section>
        )
      case "sources":
        return (
          <section key={i} className="wrap prose sources">
            <h2>{block.heading[lang]}</h2>
            <ol dir="ltr" lang="en">
              {block.items.map((s) => (
                <li key={s.text}>
                  {s.text}
                  {s.href ? (
                    <>
                      {" "}
                      <a href={s.href} target="_blank" rel="noopener noreferrer">
                        Link
                      </a>
                    </>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>
        )
    }
  })
}
