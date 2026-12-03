import { Layers, Zap, Droplets } from "lucide-react"
import { ProductDevice } from "./ProductDevice"
import { Grain } from "./Grain"

export function Features() {
  return (
    <section id="funciones" className="relative overflow-hidden bg-foreground px-ds-xl py-ds-3xl text-background" data-oid="916911173f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <Grain />
      <div className="relative mx-auto max-w-[1440px]" data-oid="578f6d4bb4">
        <div className="flex items-end justify-between gap-ds-xl border-b border-background/20 pb-ds-lg" data-oid="232f1ff530">
          <h2 className="type-display text-[7rem] text-background" data-oid="60053d1108">Tres trucos,<br data-oid="7c3c62292a" />cero cables.</h2>
          <p className="type-caption max-w-[260px] text-right text-background/60" data-oid="a04e81dea9">CAPÍTULO 02 // LO QUE HACE QUE TRECE SEA TRECE</p>
        </div>

        <div className="mt-ds-2xl grid grid-cols-12 gap-ds-lg" data-oid="ce2c321cfc">
          {/* Feature 1 — big */}
          <article className="relative col-span-12 min-h-[560px] overflow-hidden bg-secondary p-ds-xl text-foreground lg:col-span-7" data-oid="809ca78a21">
            <span className="type-caption text-foreground" data-oid="b64d6215f4">01 — CAPAS</span>
            <h3 className="type-heading mt-ds-lg max-w-[420px] text-[3.5rem] text-foreground" data-oid="b69fbbf84b">Collage en capas, impreso de un golpe</h3>
            <p className="type-body mt-ds-md max-w-[380px] text-foreground/80" data-oid="7103e83895">Arrastra fotos, recortes y tipografía en la app. Trece imprime hasta cinco capas con transparencias reales, como un fotomontaje de Hannah Höch o un combine de Rauschenberg.</p>
            <Layers className="absolute bottom-ds-xl left-ds-xl h-10 w-10 text-foreground" data-oid="d52ee08159" />
            <p className="absolute right-ds-xl top-ds-xl rotate-[6deg] bg-foreground px-ds-sm py-ds-xs font-label text-[12px] tracking-[0.24em] text-secondary" data-oid="1ede02eb67">5 CAPAS · 0 TIJERAS</p>
            <div className="absolute bottom-[-12%] right-[-4%] rotate-[10deg]" data-oid="0af7b45558">
              <ProductDevice variant="vermilion" className="w-[300px]" />
            </div>
          </article>

          <div className="col-span-12 flex flex-col gap-ds-lg lg:col-span-5 lg:pt-ds-3xl" data-oid="1ccfb70a3a">
            {/* Feature 2 */}
            <article className="relative rotate-[-1.5deg] bg-primary p-ds-xl text-primary-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]" data-oid="52547b0bc2">
              <div className="flex items-center justify-between" data-oid="5baff7cb12">
                <span className="type-caption text-primary-foreground" data-oid="e92f6252fd">02 — VELOCIDAD</span>
                <Zap className="h-6 w-6 text-secondary" data-oid="8a0e3504ac" />
              </div>
              <h3 className="type-heading mt-ds-md text-primary-foreground" data-oid="79a3aa59e2">9 segundos por A5</h3>
              <p className="type-body mt-ds-sm text-primary-foreground/80" data-oid="a0e6826c1c">Cabezal térmico de doble pasada. Del teléfono al muro más rápido que un jump cut de Godard.</p>
            </article>

            {/* Feature 3 */}
            <article className="relative ml-ds-2xl rotate-[2deg] bg-accent p-ds-xl text-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]" data-oid="317c600748">
              <div className="flex items-center justify-between" data-oid="557adfbda1">
                <span className="type-caption text-foreground" data-oid="077bb8d316">03 — TINTA</span>
                <Droplets className="h-6 w-6 text-foreground" data-oid="d5241a6cf5" />
              </div>
              <h3 className="type-heading mt-ds-md text-foreground" data-oid="b05ae3c383">Pigmento que no se borra</h3>
              <p className="type-body mt-ds-sm text-foreground/80" data-oid="b4159f71b4">Pigmento vegetal resistente al agua y al sol, 120 pósters por carga. Producción en serie, como en la Factory de Warhol.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
