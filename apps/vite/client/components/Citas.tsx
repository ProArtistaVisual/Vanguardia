import { Disc3, Eye, Film, Radio, Scissors, Tv } from "lucide-react"
import { Grain } from "./Grain"

export function Citas() {
  return (
    <section id="citas" className="relative overflow-hidden bg-primary px-ds-xl py-ds-3xl text-primary-foreground" data-oid="86ef39d94a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <Grain />
      <div className="relative mx-auto max-w-[1600px]" data-oid="2fff537eba">
        <div className="flex items-end justify-between gap-ds-xl border-b border-primary-foreground/30 pb-ds-lg" data-oid="19575e69da">
          <h2 className="type-display text-[7rem] text-primary-foreground" data-oid="589e490151">Frases para pegar en la pared</h2>
          <p className="type-caption max-w-[280px] text-right text-primary-foreground/70" data-oid="44a0943029">CAPÍTULO 02.7 // CITAS ROBADAS, COMO DEBE SER</p>
        </div>

        {/* quote collage */}
        <div className="relative mt-ds-2xl grid grid-cols-12 gap-ds-lg" data-oid="adf184a51b">
          <figure className="col-span-7 rotate-[-2deg] bg-background p-ds-xl text-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]" data-oid="b9b0993c5f">
            <blockquote className="font-display text-[4.5rem] font-black italic leading-[0.95] text-foreground" data-oid="0d405370fa">«El medio es el mensaje.»</blockquote>
            <figcaption className="type-caption mt-ds-lg text-primary" data-oid="596b065d39">MARSHALL McLUHAN — 1964</figcaption>
          </figure>

          <figure className="col-span-5 mt-ds-2xl rotate-[3deg] bg-secondary p-ds-xl text-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]" data-oid="ab3ed07323">
            <blockquote className="font-display text-[2.5rem] font-black leading-[1] text-foreground" data-oid="d69e543a78">«En el futuro, todos serán famosos durante quince minutos.»</blockquote>
            <figcaption className="type-caption mt-ds-lg text-foreground" data-oid="2c32acdd09">ANDY WARHOL — 1968</figcaption>
          </figure>

          <figure className="col-span-4 -mt-ds-lg rotate-[2deg] bg-foreground p-ds-xl text-background shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]" data-oid="4b2a37da09">
            <blockquote className="font-display text-[2.25rem] font-semibold italic leading-[1.05] text-background" data-oid="1d7281f9c1">«No tengo nada que decir y lo estoy diciendo.»</blockquote>
            <figcaption className="type-caption mt-ds-lg text-secondary" data-oid="fc76ba49f5">JOHN CAGE — CONFERENCIA SOBRE NADA, 1949</figcaption>
          </figure>

          <figure className="col-span-5 rotate-[-3deg] bg-accent p-ds-xl text-accent-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]" data-oid="a59b44456c">
            <blockquote className="font-display text-[2.25rem] font-black leading-[1.05] text-accent-foreground" data-oid="824f34f145">«Una película debe tener principio, nudo y desenlace, pero no necesariamente en ese orden.»</blockquote>
            <figcaption className="type-caption mt-ds-lg text-accent-foreground" data-oid="2d1b75ee39">JEAN-LUC GODARD</figcaption>
          </figure>

          <figure className="col-span-3 mt-ds-xl rotate-[4deg] border-4 border-foreground bg-background p-ds-lg text-foreground" data-oid="8d56990286">
            <blockquote className="font-display text-[3rem] font-black leading-none text-foreground" data-oid="98f0a886cb">«Menos es aburrido.»</blockquote>
            <figcaption className="type-caption mt-ds-md text-foreground" data-oid="1a16aab4a9">ROBERT VENTURI — 1966</figcaption>
          </figure>

          <figure className="col-span-6 col-start-4 -mt-ds-md rotate-[-1deg] bg-background p-ds-xl text-foreground shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]" data-oid="5a84d786b8">
            <blockquote className="font-display text-[3.5rem] font-black italic leading-none text-foreground" data-oid="302f7051cb">Ceci n’est pas une <span className="text-accent" data-oid="860fd92a66">pipe.</span></blockquote>
            <figcaption className="type-caption mt-ds-md text-primary" data-oid="63e7a80ae6">RENÉ MAGRITTE — LA TRAICIÓN DE LAS IMÁGENES, 1929</figcaption>
          </figure>
        </div>

        {/* iconography legend */}
        <div className="mt-ds-3xl" data-oid="4bde110459">
          <p className="type-label text-secondary" data-oid="48d4cb8793">LEYENDA DE SÍMBOLOS //</p>
          <ul className="mt-ds-lg grid grid-cols-6 border-t border-primary-foreground/30" data-oid="704dfb60c8">
            <li className="flex flex-col gap-ds-sm border-r border-primary-foreground/30 py-ds-lg pr-ds-md" data-oid="6619257a05">
              <div className="h-10 w-10 bg-foreground" data-oid="b97081c58c" />
              <span className="type-heading text-[1.5rem] text-primary-foreground" data-oid="7d1c04e854">El cuadrado</span>
              <span className="type-caption text-primary-foreground/70" data-oid="fd1d425e96">MALÉVICH — EL FIN DE LA PINTURA</span>
            </li>
            <li className="flex flex-col gap-ds-sm border-r border-primary-foreground/30 px-ds-md py-ds-lg" data-oid="7954e00cbd">
              <Eye className="h-10 w-10 text-secondary" data-oid="2c2f9ca49d" />
              <span className="type-heading text-[1.5rem] text-primary-foreground" data-oid="2f7984323e">El ojo</span>
              <span className="type-caption text-primary-foreground/70" data-oid="fe57a8b7cc">BUÑUEL — MIRAR DUELE</span>
            </li>
            <li className="flex flex-col gap-ds-sm border-r border-primary-foreground/30 px-ds-md py-ds-lg" data-oid="333bb907cb">
              <Scissors className="h-10 w-10 text-accent" data-oid="b176320aec" />
              <span className="type-heading text-[1.5rem] text-primary-foreground" data-oid="4e1c081686">La tijera</span>
              <span className="type-caption text-primary-foreground/70" data-oid="353621d7bb">HÖCH — EL COLLAGE</span>
            </li>
            <li className="flex flex-col gap-ds-sm border-r border-primary-foreground/30 px-ds-md py-ds-lg" data-oid="65442cf710">
              <Film className="h-10 w-10 text-secondary" data-oid="9814a08bb6" />
              <span className="type-heading text-[1.5rem] text-primary-foreground" data-oid="9e9f40c9df">El corte</span>
              <span className="type-caption text-primary-foreground/70" data-oid="221aa612ba">EISENSTEIN — MONTAJE</span>
            </li>
            <li className="flex flex-col gap-ds-sm border-r border-primary-foreground/30 px-ds-md py-ds-lg" data-oid="ab1259196a">
              <Radio className="h-10 w-10 text-accent" data-oid="f7e3bcaba8" />
              <span className="type-heading text-[1.5rem] text-primary-foreground" data-oid="4fd2dca036">El ruido</span>
              <span className="type-caption text-primary-foreground/70" data-oid="8e4cbc2147">RUSSOLO — INTONARUMORI</span>
            </li>
            <li className="flex flex-col gap-ds-sm py-ds-lg pl-ds-md" data-oid="41ed8383f8">
              <div className="flex items-center gap-ds-sm" data-oid="8913303a7b">
                <Tv className="h-10 w-10 text-secondary" data-oid="64662a5f00" />
                <Disc3 className="h-10 w-10 text-primary-foreground" data-oid="3ebb35faff" />
              </div>
              <span className="type-heading text-[1.5rem] text-primary-foreground" data-oid="917286ea0a">La pantalla</span>
              <span className="type-caption text-primary-foreground/70" data-oid="ebd478d5c9">NAM JUNE PAIK — VIDEOARTE</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
