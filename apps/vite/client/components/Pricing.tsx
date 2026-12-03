import { useState } from "react"
import { Check, ShoppingBag } from "lucide-react"
import { ProductDevice } from "./ProductDevice"
import { Grain } from "./Grain"

export function Pricing() {
  const [added, setAdded] = useState(false)

  return (
    <section id="precio" className="relative overflow-hidden bg-background px-ds-xl py-ds-3xl" data-oid="7e19dc315d" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <Grain />
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-ds-xl" data-oid="d81e3f1a74">
        <div className="relative col-span-12 flex min-h-[620px] items-end justify-center bg-muted lg:col-span-6" data-oid="e20f6c81bb">
          <div className="absolute left-[8%] top-[10%] h-[40%] w-[30%] rotate-[-6deg] bg-secondary" data-oid="b46c47f1bb" />
          <div className="absolute right-[10%] top-[18%] h-[30%] w-[30%] rounded-full bg-accent mix-blend-multiply" data-oid="876d5d6b18" />
          <span className="type-caption absolute left-ds-lg top-ds-lg text-foreground" data-oid="d323a472ec">EDICIÓN 01 // 1.300 UNIDADES</span>
          <p className="absolute bottom-ds-lg right-ds-lg rotate-[-4deg] bg-primary px-ds-md py-ds-sm font-label text-[13px] font-bold tracking-[0.18em] text-primary-foreground" data-oid="7aaabf1de8">CUANDO SE ACABEN, SE ACABARON</p>
          <div className="absolute right-[8%] top-[52%] flex h-[130px] w-[130px] rotate-[12deg] items-center justify-center rounded-full bg-warning" data-oid="bbcd03aeff">
            <span className="font-display text-[40px] font-black italic leading-none text-warning-foreground" data-oid="06ba7f1de8">-17%</span>
          </div>
          <div className="relative mb-ds-2xl rotate-[-6deg]" data-oid="bb98c822ae">
            <ProductDevice className="w-[360px]" />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8" data-oid="b50893237b">
          <p className="type-caption text-primary" data-oid="1c381858fb">CAPÍTULO 03 // PRECIO</p>
          <h2 className="type-display mt-ds-md text-[6rem] text-foreground" data-oid="3336c64af3">Una prensa. Todo el muro.</h2>
          <div className="mt-ds-xl flex items-end gap-ds-md border-y-2 border-foreground py-ds-lg" data-oid="f58333a8de">
            <p className="type-display text-[8rem] text-accent" data-oid="8a822aaf2e">$189</p>
            <div className="pb-ds-md" data-oid="5c0e266ecf">
              <p className="type-label text-foreground" data-oid="da5a8e54d8">USD</p>
              <p className="type-caption text-muted-foreground" data-oid="5fddbbe9f9">ENVÍO GRATIS</p>
            </div>
            <p className="type-caption ml-auto pb-ds-md text-muted-foreground line-through" data-oid="d9da597587">$229</p>
          </div>
          <ul className="mt-ds-lg space-y-ds-sm" data-oid="b0f60c1598">
            <li className="type-body flex items-center gap-ds-sm text-foreground" data-oid="588c8ff553"><Check className="h-4 w-4 text-primary" data-oid="b2b6cb8e0b" />Prensa Trece + funda de lona</li>
            <li className="type-body flex items-center gap-ds-sm text-foreground" data-oid="33fa133de7"><Check className="h-4 w-4 text-primary" data-oid="5469dd4696" />2 cartuchos de pigmento (240 pósters)</li>
            <li className="type-body flex items-center gap-ds-sm text-foreground" data-oid="85f1154b7c"><Check className="h-4 w-4 text-primary" data-oid="4268fdece8" />Rollo A5 de papel algodón 180 g</li>
            <li className="type-body flex items-center gap-ds-sm text-foreground" data-oid="9ca72f2170"><Check className="h-4 w-4 text-primary" data-oid="a8ac42e378" />App Trece Studio con 300 plantillas</li>
          </ul>
          <div className="mt-ds-xl flex items-center gap-ds-md" data-oid="4d1bf9eaba">
            <button type="button" onClick={() => setAdded(true)} aria-pressed={added} className="ds-button ds-button-primary min-h-[60px] bg-warning px-ds-xl text-[15px] text-warning-foreground hover:bg-[color-mix(in_srgb,var(--warning)_78%,var(--accent))]" data-oid="77854f35ea">
              <ShoppingBag className="h-4 w-4" data-oid="5ba1e735ee" />
              COMPRAR AHORA
            </button>
            <a href="#faq" className="ds-button ds-button-secondary min-h-[60px] px-ds-lg" data-oid="ae895990e9">DUDAS</a>
          </div>
          <p role="status" className="type-caption mt-ds-md min-h-[1.4em] text-success" data-oid="7329806a89">{added ? "✓ RESERVADA — TE ESCRIBIMOS ANTES DEL 13.03" : ""}</p>
        </div>
      </div>
    </section>
  )
}
