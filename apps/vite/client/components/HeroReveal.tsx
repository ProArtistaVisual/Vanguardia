import { useRef } from "react"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { ProductDevice } from "./ProductDevice"
import { Grain } from "./Grain"

// user-supplied 6×2 poster sheet; each poster is cropped with background-position
const posterSheet = `url(${assetPath("mercury-attachments/trece-posters.png")})`

export function HeroReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })

  // spring-smoothed progress gives the entrance an elastic overshoot
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 16, mass: 0.5 })

  const deviceY = useTransform(smooth, [0, 0.32, 0.44, 0.6], ["115vh", "-8vh", "4vh", "0vh"])
  const deviceScale = useTransform(smooth, [0, 0.32, 0.44, 0.6], [0.15, 1.4, 1.02, 1.15])
  const deviceRotate = useTransform(smooth, [0, 0.32, 0.46, 0.6], [-200, 12, -8, -4])
  const deviceRotateY = useTransform(smooth, [0, 0.32, 0.6], [80, -18, 0])
  const deviceSkew = useTransform(smooth, [0, 0.28, 0.42], [24, -10, 0])
  const deviceBlurPx = useTransform(smooth, [0, 0.26, 0.36], [18, 6, 0])
  const deviceFilter = useTransform(deviceBlurPx, (v) => `blur(${v}px)`)
  const deviceOpacity = useTransform(smooth, [0, 0.08], [0, 1])

  // impact burst behind the product
  const burstScale = useTransform(smooth, [0.26, 0.36, 0.6], [0, 1.5, 1])
  const burstRotate = useTransform(smooth, [0.26, 0.6], [-90, 18])
  const burstOpacity = useTransform(smooth, [0.26, 0.32, 0.85], [0, 1, 0.85])
  const slashX = useTransform(smooth, [0.22, 0.4], ["-120vw", "0vw"])
  const slashX2 = useTransform(smooth, [0.26, 0.44], ["120vw", "0vw"])
  const ringScale = useTransform(smooth, [0.3, 0.55], [0.2, 2.6])
  const ringOpacity = useTransform(smooth, [0.3, 0.36, 0.55], [0, 1, 0])
  const titleY = useTransform(scrollYProgress, [0, 0.6], ["0vh", "-8vh"])
  const titleOpacity = useTransform(scrollYProgress, [0.5, 0.85], [1, 0.12])
  const leftX = useTransform(scrollYProgress, [0, 0.7], ["0%", "-18%"])
  const rightX = useTransform(scrollYProgress, [0, 0.7], ["0%", "18%"])
  const captionOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1])
  const hintOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])

  // soft parallax — rows drift at different speeds; left/right rows share speeds so the collage stays symmetric
  const drift = useSpring(scrollYProgress, { stiffness: 60, damping: 20, mass: 0.8 })
  const rowTop = useTransform(drift, [0, 1], ["0vh", "-20vh"])
  const rowMid = useTransform(drift, [0, 1], ["0vh", "-10vh"])
  const rowLow = useTransform(drift, [0, 1], ["0vh", "-30vh"])
  const badgeRotate = useTransform(drift, [0, 1], [0, 220])

  return (
    <section ref={ref} className="relative h-[300vh] bg-background" data-oid="11ee40f80b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="sticky top-0 h-screen overflow-hidden" data-oid="aa6c45a7d3">
        {/* acid gradient backdrop (user-supplied) */}
        <img src={assetPath("mercury-attachments/degradado-acido.jpg")} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true }} data-oid="12a9dc2a91" />
        {/* color field behind the collage */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[14vw] bg-primary" data-oid="3fb7f6d6f3" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[14vw] bg-accent" data-oid="a0f973a2ae" />
        <div className="pointer-events-none absolute left-0 top-0 h-[38vh] w-[22vw] bg-secondary [clip-path:polygon(0_0,100%_0,62%_100%,0_88%)]" data-oid="15dde16c8f" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[38vh] w-[22vw] bg-secondary [clip-path:polygon(38%_0,100%_12%,100%_100%,0_100%)]" data-oid="cce8c23198" />

        {/* ---------- LEFT COLLAGE (mirror of right) — all posters 30vh × 17vh ---------- */}
        <motion.div style={{ x: leftX }} className="pointer-events-none absolute inset-y-0 left-0 w-1/2" data-oid="c8b1e09f93" data-oid-style-dynamic="x">
          <motion.div style={{ y: rowTop }} className="absolute inset-0" data-oid="7fe1533421" data-oid-style-dynamic="y">
            <div className="absolute left-[3%] top-[10%] h-[30vh] w-[17vh] rotate-[-3deg] overflow-hidden border-[5px] border-background bg-muted shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)]" data-oid="791c6b39ae">
              <div className="h-full w-full bg-[length:630%_210%] bg-[position:20.28%_2.27%]" style={{ backgroundImage: posterSheet }} data-oid="a239f33910" data-oid-style-dynamic="backgroundImage" />
            </div>
          </motion.div>
          <motion.div style={{ y: rowMid }} className="absolute inset-0" data-oid="13b6b6bf87" data-oid-style-dynamic="y">
            <div className="absolute left-[25%] top-[44%] h-[30vh] w-[17vh] rotate-[3deg] overflow-hidden border-[5px] border-background bg-muted shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)]" data-oid="a056986b23">
              <div className="h-full w-full bg-[length:630%_210%] bg-[position:40.09%_2.27%]" style={{ backgroundImage: posterSheet }} data-oid="7e61c96a4c" data-oid-style-dynamic="backgroundImage" />
            </div>
            <p className="absolute left-[22%] top-[40%] rotate-[-4deg] border-2 border-foreground bg-background px-ds-sm py-ds-xs font-label text-[12px] tracking-[0.24em] text-foreground line-through decoration-accent decoration-[3px]" data-oid="3fb3e96583">PROHIBIDO FIJAR CARTELES</p>
            <p className="absolute left-[23%] top-[72%] rotate-[-4deg] bg-warning px-ds-md py-ds-sm font-label text-[14px] font-bold tracking-[0.18em] text-warning-foreground shadow-[0_14px_30px_-14px_rgba(0,0,0,0.6)]" data-oid="eab6cb4b45">NO ES UNA IMPRESORA.</p>
          </motion.div>
          <motion.div style={{ y: rowLow }} className="absolute inset-0" data-oid="706ea39e40" data-oid-style-dynamic="y">
            <div className="absolute left-[3%] top-[66%] h-[30vh] w-[17vh] rotate-[4deg] overflow-hidden border-[5px] border-background bg-muted shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)]" data-oid="e9eee3c3c1">
              <div className="h-full w-full bg-[length:630%_210%] bg-[position:0.47%_97.73%]" style={{ backgroundImage: posterSheet }} data-oid="60b263c495" data-oid-style-dynamic="backgroundImage" />
            </div>
          </motion.div>
          <p className="absolute left-[3%] top-[46%] rotate-180 font-display text-[3.5rem] font-black italic leading-none text-primary-foreground [writing-mode:vertical-rl]" data-oid="e1a44e022f">ruido.</p>
        </motion.div>

        {/* ---------- RIGHT COLLAGE (mirror of left) ---------- */}
        <motion.div style={{ x: rightX }} className="pointer-events-none absolute inset-y-0 right-0 w-1/2" data-oid="05c1605396" data-oid-style-dynamic="x">
          <motion.div style={{ y: rowTop }} className="absolute inset-0" data-oid="355c05906b" data-oid-style-dynamic="y">
            <div className="absolute right-[3%] top-[10%] h-[30vh] w-[17vh] rotate-[3deg] overflow-hidden border-[5px] border-background bg-muted shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)]" data-oid="802c9e26ca">
              <div className="h-full w-full bg-[length:630%_210%] bg-[position:99.53%_2.27%]" style={{ backgroundImage: posterSheet }} data-oid="5203a08478" data-oid-style-dynamic="backgroundImage" />
            </div>
          </motion.div>
          <motion.div style={{ y: rowMid }} className="absolute inset-0" data-oid="2385fd96fd" data-oid-style-dynamic="y">
            <div className="absolute right-[25%] top-[44%] h-[30vh] w-[17vh] rotate-[-3deg] overflow-hidden border-[5px] border-background bg-muted shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)]" data-oid="bbb27af716">
              <div className="h-full w-full bg-[length:630%_210%] bg-[position:59.91%_2.27%]" style={{ backgroundImage: posterSheet }} data-oid="c037543028" data-oid-style-dynamic="backgroundImage" />
            </div>
            <motion.div style={{ rotate: badgeRotate }} className="absolute right-[21%] top-[37%] flex h-[120px] w-[120px] items-center justify-center rounded-full bg-warning shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]" data-oid="04eaf9aff8" data-oid-style-dynamic="rotate">
              <div className="flex flex-col items-center" data-oid="1aab22bf57">
                <span className="font-display text-[36px] font-black italic leading-none text-foreground" data-oid="442490e8e3">-17%</span>
                <span className="mt-ds-xs font-label text-[8px] tracking-[0.24em] text-foreground" data-oid="ea047493a9">SOLO EDICIÓN 01</span>
              </div>
            </motion.div>
            <p className="absolute right-[23%] top-[72%] rotate-[4deg] bg-primary px-ds-md py-ds-sm font-label text-[14px] font-bold tracking-[0.18em] text-primary-foreground shadow-[0_14px_30px_-14px_rgba(0,0,0,0.6)]" data-oid="150f9b583a">PEGA. ROMPE. REPITE.</p>
          </motion.div>
          <motion.div style={{ y: rowLow }} className="absolute inset-0" data-oid="195d04a4a2" data-oid-style-dynamic="y">
            <div className="absolute right-[3%] top-[66%] h-[30vh] w-[17vh] rotate-[-4deg] overflow-hidden border-[5px] border-background bg-muted shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)]" data-oid="3dff58bf12">
              <div className="h-full w-full bg-[length:630%_210%] bg-[position:99.53%_97.73%]" style={{ backgroundImage: posterSheet }} data-oid="4a3e4e46dc" data-oid-style-dynamic="backgroundImage" />
            </div>
          </motion.div>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_36%_50%_at_center,rgba(255,255,255,0.18)_30%,transparent_100%)]" data-oid="7bd72dae4b" />
        <Grain />

        {/* nav */}
        <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-ds-xl py-ds-lg" data-oid="af91b552b4">
          <a href="#top" className="bg-background px-ds-sm font-display text-[28px] font-black italic leading-none text-foreground" data-oid="06547d4df7">Trece.</a>
          <nav className="flex items-center gap-ds-lg bg-background px-ds-md py-ds-xs" data-oid="56a65faa67">
            <a href="#referentes" className="type-label text-foreground hover:text-primary" data-oid="f4d3a84adb">REFERENTES</a>
            <a href="#citas" className="type-label text-foreground hover:text-primary" data-oid="0ec2547c00">CITAS</a>
            <a href="#funciones" className="type-label text-foreground hover:text-primary" data-oid="176da1cc70">FUNCIONES</a>
            <a href="#precio" className="type-label text-foreground hover:text-primary" data-oid="8af43886e6">PRECIO</a>
            <a href="#faq" className="type-label text-foreground hover:text-primary" data-oid="1fb8f1599e">FAQ</a>
            <a href="#precio" className="ds-button ds-button-primary bg-warning text-warning-foreground hover:bg-[color-mix(in_srgb,var(--warning)_78%,var(--accent))]" data-oid="0b597c1c14">COMPRAR</a>
          </nav>
        </header>

        {/* title — kept inside the central band, clear of the collage columns */}
        <motion.div style={{ y: titleY, opacity: titleOpacity }} className="absolute inset-x-0 top-[14%] z-10 flex flex-col items-center" data-oid="99ab536334" data-oid-style-dynamic="y,opacity">
          <p className="type-caption bg-foreground px-ds-sm py-ds-xs text-background" data-oid="8bb73b3066">ARTE · CINE · MÚSICA — VANGUARDIA DE BOLSILLO — 13.03</p>
          <h1 className="type-display mt-ds-md max-w-[48vw] text-center text-[8rem] text-foreground" data-oid="c67049eb3b">
            Imprime el <span className="italic text-primary" data-oid="11f2b8a347">ruido</span>
          </h1>
          <p className="type-heading mt-ds-md bg-secondary px-ds-md text-[1.75rem] text-foreground" data-oid="4a8459e0ad">la prensa de pósters para la vanguardia que cabe en tu bolsillo</p>
        </motion.div>

        {/* impact layers */}
        <div className="pointer-events-none absolute inset-0 z-[15] flex items-end justify-center pb-[14vh]" data-oid="51119138bd">
          <motion.div style={{ scale: burstScale, rotate: burstRotate, opacity: burstOpacity }} className="absolute bottom-[12vh] h-[46vh] w-[46vh]" data-oid="e032d088cb" data-oid-style-dynamic="scale,rotate,opacity">
            <div className="h-full w-full bg-warning [clip-path:polygon(50%_0%,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]" data-oid="42cf2f2bc3" />
          </motion.div>
          <motion.div style={{ scale: ringScale, opacity: ringOpacity }} className="absolute bottom-[22vh] h-[30vh] w-[30vh] rounded-full border-[6px] border-primary" data-oid="c51e9956b3" data-oid-style-dynamic="scale,opacity" />
        </div>
        <motion.div style={{ x: slashX }} className="pointer-events-none absolute bottom-[30vh] left-[-10vw] z-[14] h-[7vh] w-[120vw] -rotate-[8deg] bg-secondary" data-oid="c75356c375" data-oid-style-dynamic="x">
          <span className="absolute left-[40vw] top-1/2 -translate-y-1/2 font-label text-[11px] tracking-[0.3em] text-secondary-foreground" data-oid="d490e1d4a3">IMPACTO // TRECE // IMPACTO // TRECE // IMPACTO</span>
        </motion.div>
        <motion.div style={{ x: slashX2 }} className="pointer-events-none absolute bottom-[18vh] left-[-10vw] z-[14] h-[3vh] w-[120vw] rotate-[5deg] bg-primary" data-oid="11a50ed401" data-oid-style-dynamic="x" />

        {/* product */}
        <div className="absolute inset-x-0 bottom-[6%] z-20 flex justify-center [perspective:1200px]" data-oid="ee7e378c9f">
          <motion.div style={{ y: deviceY, scale: deviceScale, rotate: deviceRotate, rotateY: deviceRotateY, skewX: deviceSkew, filter: deviceFilter, opacity: deviceOpacity }} data-oid="ca43706b72" data-oid-style-dynamic="y,scale,rotate,rotateY,skewX,filter,opacity">
            <ProductDevice />
          </motion.div>
        </div>

        <motion.div style={{ opacity: captionOpacity }} className="absolute bottom-[5%] left-[24vw] z-20 max-w-[300px] bg-background p-ds-md shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]" data-oid="f520d97105" data-oid-style-dynamic="opacity">
          <p className="type-caption text-primary" data-oid="67bb44d041">FIG. 01 — TRECE PRESS</p>
          <p className="type-body mt-ds-sm text-muted-foreground" data-oid="026919e230">Del teléfono al papel en 9 segundos. Tinta pigmentada, formato A5, sin cables.</p>
        </motion.div>
        <motion.div style={{ opacity: captionOpacity }} className="absolute bottom-[5%] right-[24vw] z-20 bg-foreground p-ds-md text-right shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]" data-oid="6d33503645" data-oid-style-dynamic="opacity">
          <p className="type-caption text-background" data-oid="44c6b987f6">DESDE</p>
          <p className="font-display text-[64px] font-black leading-none text-secondary" data-oid="55d9735dbc">$189</p>
        </motion.div>

        <motion.div style={{ opacity: hintOpacity }} className="absolute bottom-ds-lg left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-ds-xs" data-oid="bf51d2ca0f" data-oid-style-dynamic="opacity">
          <span className="type-caption text-foreground" data-oid="a462e3a913">DESLIZA</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-foreground" data-oid="a2737fe107" />
        </motion.div>
      </div>
    </section>
  )
}
