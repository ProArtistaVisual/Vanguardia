import { motion } from "framer-motion"

const loop = { duration: 28, repeat: Infinity, ease: "linear" as const }

/** Crossed tilted bands between hero and features. */
export function ManifestoBand() {
  return (
    <section aria-label="Manifiesto" className="relative h-[260px] overflow-hidden bg-foreground" data-oid="e57feba2fa" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="absolute inset-x-[-5%] top-[38px] rotate-[-3deg] bg-secondary py-ds-md" data-oid="ca3805e5ca">
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={loop} className="flex w-max gap-ds-xl whitespace-nowrap" data-oid="a19c085ee3">
          <p className="font-display text-[4.5rem] font-black italic leading-none text-foreground" data-oid="85ce0db676">Dadá no significa nada ✶ Imprime el ruido ✶ Todo es collage ✶ El autor ha muerto ✶ Dadá no significa nada ✶ Imprime el ruido ✶ Todo es collage ✶ El autor ha muerto ✶</p>
          <p className="font-display text-[4.5rem] font-black italic leading-none text-foreground" aria-hidden="true" data-oid="0a6d6e3cfe">Dadá no significa nada ✶ Imprime el ruido ✶ Todo es collage ✶ El autor ha muerto ✶ Dadá no significa nada ✶ Imprime el ruido ✶ Todo es collage ✶ El autor ha muerto ✶</p>
        </motion.div>
      </div>
      <div className="absolute inset-x-[-5%] bottom-[34px] rotate-[2.5deg] bg-accent py-ds-sm" data-oid="7f6ce55aa2">
        <motion.div animate={{ x: ["-50%", "0%"] }} transition={loop} className="flex w-max gap-ds-xl whitespace-nowrap" data-oid="2f3a1b3707">
          <p className="type-label text-[1.25rem] text-accent-foreground" data-oid="ba208d9a43">DUCHAMP // WARHOL // GODARD // LYNCH // CAGE // KRAFTWERK // BASQUIAT // KRUGER // DEREN // ENO // HÖCH // RUSSOLO // DUCHAMP // WARHOL // GODARD // LYNCH // CAGE // KRAFTWERK // BASQUIAT // KRUGER // DEREN // ENO // HÖCH // RUSSOLO //</p>
          <p className="type-label text-[1.25rem] text-accent-foreground" aria-hidden="true" data-oid="79585b17a2">DUCHAMP // WARHOL // GODARD // LYNCH // CAGE // KRAFTWERK // BASQUIAT // KRUGER // DEREN // ENO // HÖCH // RUSSOLO // DUCHAMP // WARHOL // GODARD // LYNCH // CAGE // KRAFTWERK // BASQUIAT // KRUGER // DEREN // ENO // HÖCH // RUSSOLO //</p>
        </motion.div>
      </div>
    </section>
  )
}

/** Cobalt statement strip between pricing and FAQ. */
export function StampBand() {
  return (
    <section aria-label="Declaración" className="relative overflow-hidden bg-primary py-ds-lg" data-oid="5a0d17d554" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ ...loop, duration: 36 }} className="flex w-max gap-ds-xl whitespace-nowrap" data-oid="d61ee53bdf">
        <p className="font-display text-[3rem] font-black leading-none text-primary-foreground" data-oid="a7ea175f65">Ceci n’est pas une imprimante. <span className="italic text-secondary" data-oid="36ee75e282">1.300 unidades.</span> El arte es lo que tú decides. <span className="italic text-accent" data-oid="308c046373">Pégalo.</span> Ceci n’est pas une imprimante. <span className="italic text-secondary" data-oid="af8011df61">1.300 unidades.</span> El arte es lo que tú decides. <span className="italic text-accent" data-oid="e8d6d6b05d">Pégalo.</span></p>
        <p className="font-display text-[3rem] font-black leading-none text-primary-foreground" aria-hidden="true" data-oid="f9db7a10d0">Ceci n’est pas une imprimante. <span className="italic text-secondary" data-oid="7b2c388d46">1.300 unidades.</span> El arte es lo que tú decides. <span className="italic text-accent" data-oid="525f9af982">Pégalo.</span> Ceci n’est pas une imprimante. <span className="italic text-secondary" data-oid="b00e76ba99">1.300 unidades.</span> El arte es lo que tú decides. <span className="italic text-accent" data-oid="dc648b9db0">Pégalo.</span></p>
      </motion.div>
    </section>
  )
}
