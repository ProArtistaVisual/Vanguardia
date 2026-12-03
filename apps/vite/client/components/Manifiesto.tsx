import { Grain } from "./Grain"

export function Manifiesto() {
  return (
    <section id="manifiesto" aria-label="Manifiesto" className="relative overflow-hidden bg-accent px-ds-xl py-ds-3xl" data-oid="7138dfc8cc" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <Grain />
      {/* cobalt slab cutting diagonally across the vermilion field */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[46%] bg-primary [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]" data-oid="dde1907df5" />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-12 gap-ds-xl" data-oid="9016bc8165">
        <div className="col-span-12 lg:col-span-6" data-oid="befbbd3ff0">
          <p className="type-caption inline-block bg-foreground px-ds-sm py-ds-xs text-background" data-oid="7c600f5609">MANIFIESTO TRECE // 13.03 // FIRMA QUIEN SE ATREVA</p>
          <h2 className="type-display mt-ds-lg text-[8.5rem] leading-[0.88] text-accent-foreground" data-oid="f84804a848">Contra el buen gusto.</h2>
          <p className="type-body mt-ds-xl max-w-[460px] text-[1.25rem] text-accent-foreground" data-oid="2b7dab4b70">Las vanguardias no pidieron permiso a los museos. La posmodernidad no pidió permiso a la historia. Nosotros tampoco.</p>
        </div>

        <ol className="col-span-12 flex flex-col gap-ds-lg lg:col-span-5 lg:col-start-8 lg:pt-ds-xl" data-oid="6a1b028858">
          <li className="border-b border-primary-foreground/30 pb-ds-md" data-oid="c1b849cac1">
            <span className="type-caption text-secondary" data-oid="154b846b5f">I.</span>
            <p className="mt-ds-xs font-display text-[3rem] font-black leading-none text-primary-foreground" data-oid="999ab693bc">El original ha muerto. <span className="italic text-secondary" data-oid="997d05bfd4">Viva la copia.</span></p>
          </li>
          <li className="border-b border-primary-foreground/30 pb-ds-md" data-oid="4008d28c14">
            <span className="type-caption text-secondary" data-oid="dc6e3d5468">II.</span>
            <p className="mt-ds-xs font-display text-[3rem] font-black leading-none text-primary-foreground" data-oid="1968d19fd7">El ruido también es música.</p>
          </li>
          <li className="border-b border-primary-foreground/30 pb-ds-md" data-oid="eac97c4fb2">
            <span className="type-caption text-secondary" data-oid="6c6e8761ab">III.</span>
            <p className="mt-ds-xs font-display text-[3rem] font-black leading-none text-primary-foreground" data-oid="88480604a8">Corta la película. <span className="italic text-accent" data-oid="772132a489">Corta la historia.</span></p>
          </li>
          <li className="border-b border-primary-foreground/30 pb-ds-md" data-oid="b4dacf1af1">
            <span className="type-caption text-secondary" data-oid="8fbd4383b8">IV.</span>
            <p className="mt-ds-xs font-display text-[3rem] font-black leading-none text-primary-foreground" data-oid="57a47fa7a9">El muro es la galería.</p>
          </li>
          <li data-oid="bd12cb3690">
            <span className="type-caption text-secondary" data-oid="87c088d43d">V.</span>
            <p className="mt-ds-xs font-display text-[3rem] font-black italic leading-none text-secondary" data-oid="0dbb64fdcc">Si ya lo entendiste, rómpelo.</p>
          </li>
        </ol>
      </div>
    </section>
  )
}
