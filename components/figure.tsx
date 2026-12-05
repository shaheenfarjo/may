import Image from "next/image"
import { type Locale, ui } from "@/lib/i18n"
import type { Img } from "@/lib/projects"

export function Figure({ image, lang, sizes, priority = false }: { image: Img; lang: Locale; sizes: string; priority?: boolean }) {
  return (
    <figure className="figure">
      <a href={image.src} className="figure__link" aria-label={`${ui.openImage[lang]}: ${image.alt[lang]}`}>
        <Image
          src={image.src}
          alt={image.alt[lang]}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          className="figure__img"
        />
      </a>
      <figcaption className="figure__caption">
        {image.caption ? <span>{image.caption[lang]} </span> : null}
        <span className="figure__credit">{ui.imageCredit[lang]}</span>
      </figcaption>
    </figure>
  )
}
