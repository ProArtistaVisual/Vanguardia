import { assetPath } from "../lib/assetPath"
import { Grain } from "./Grain"

const posterSheet = `url(${assetPath("mercury-attachments/trece-posters.png")})`

// 6×2 sheet, zoomed 5% so each crop trims the gutters/borders of neighbouring posters
const posters = [
  { pos: "bg-[position:0.47%_2.27%]", tag: "01" },
  { pos: "bg-[position:20.28%_2.27%]", tag: "02 — DECIDIR" },
  { pos: "bg-[position:40.09%_2.27%]", tag: "03 — VULNERABLE" },
  { pos: "bg-[position:59.91%_2.27%]", tag: "04 — PROTECTOR" },
  { pos: "bg-[position:79.72%_2.27%]", tag: "05 — CALMA" },
  { pos: "bg-[position:99.53%_2.27%]", tag: "06 — FUERTE" },
  { pos: "bg-[position:0.47%_97.73%]", tag: "07 — EL TELÓN" },
  { pos: "bg-[position:20.28%_97.73%]", tag: "08 — SENTIMIENTOS" },
  { pos: "bg-[position:40.09%_97.73%]", tag: "09 — PASO" },
  { pos: "bg-[position:59.91%_97.73%]", tag: "10 — INTROSPECCIÓN" },
  { pos: "bg-[position:79.72%_97.73%]", tag: "11 — EL MUNDO" },
  { pos: "bg-[position:99.53%_97.73%]", tag: "12 — OCÉANOS" },
]

export function PosterWall() {
  return (
    <section className="relative overflow-hidden bg-background px-ds-xl py-ds-3xl" data-oid="46c416c654" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <Grain />
      <div className="relative mx-auto max-w-[1600px]" data-oid="498dd2dfb6">
        <div className="flex flex-col items-center text-center" data-oid="1fbd368133">
          <p className="type-caption text-primary" data-oid="bcb0cb5e86">CAPÍTULO 02.5 // EL MURO</p>
          <h2 className="type-display mt-ds-md text-[6rem] text-foreground" data-oid="f3bc975c38">Doce pósters, una sola prensa</h2>
          <p className="type-body mt-ds-md max-w-[560px] text-muted-foreground" data-oid="ba90314e19">Impresos con Trece en A5 y pegados tal cual. Sin imprenta, sin permiso.</p>
        </div>
        <ul className="mt-ds-2xl grid grid-cols-6 gap-ds-lg" data-oid="7b9d8243e6">
          {posters.map((poster, index) => (
            <li key={poster.tag} className="flex flex-col gap-ds-sm" data-oid="d39321e1fa" data-oid-shared="true" data-oid-instance-targetable="true">
              <div className="aspect-[4/7] w-full overflow-hidden bg-muted shadow-[0_24px_40px_-24px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-ds-sm" data-oid="ac731e4a8f" data-oid-shared="true" data-oid-instance-targetable="true">
                <div className={`h-full w-full bg-[length:630%_210%] ${poster.pos}`} style={{ backgroundImage: posterSheet }} data-index={index} data-oid="5bfeba0756" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-style-dynamic="backgroundImage" data-oid-classname-dynamic="true" />
              </div>
              <span className="type-caption text-foreground" data-oid="0ea681693b" data-oid-shared="true" data-oid-instance-targetable="true">{poster.tag}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
