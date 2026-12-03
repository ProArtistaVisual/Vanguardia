import { useState } from "react"
import { Clapperboard, Disc3, Palette } from "lucide-react"
import { Grain } from "./Grain"

type Ref = { year: string; name: string; work: string; movement: string; note: string }

const arte: Ref[] = [
  { year: "1915", name: "Kazimir Malévich", work: "Cuadrado negro", movement: "SUPREMATISMO", note: "El grado cero de la pintura: un cuadrado negro colgado donde iban los iconos." },
  { year: "1917", name: "Marcel Duchamp", work: "La fuente", movement: "DADÁ", note: "Un urinario firmado «R. Mutt». Desde entonces, el arte es una decisión." },
  { year: "1919", name: "Hannah Höch", work: "Corte con cuchillo de cocina", movement: "FOTOMONTAJE", note: "Tijera contra la República de Weimar: el collage como arma política." },
  { year: "1962", name: "Andy Warhol", work: "Latas de sopa Campbell", movement: "POP ART", note: "Serigrafía en serie. La Factory convierte el supermercado en museo." },
  { year: "1965", name: "Joseph Kosuth", work: "Una y tres sillas", movement: "CONCEPTUAL", note: "Objeto, foto y definición. La idea pesa más que la cosa." },
  { year: "1981", name: "Jean-Michel Basquiat", work: "Sin título (Calavera)", movement: "NEOEXPRESIONISMO", note: "De firmar SAMO© en los muros del SoHo a las galerías de Nueva York." },
  { year: "1989", name: "Barbara Kruger", work: "Your body is a battleground", movement: "POSMODERNISMO", note: "Futura Bold sobre rojo: el lenguaje publicitario vuelto contra sí mismo." },
]

const cine: Ref[] = [
  { year: "1925", name: "Serguéi Eisenstein", work: "El acorazado Potemkin", movement: "MONTAJE SOVIÉTICO", note: "La escalinata de Odesa: el corte como choque de ideas." },
  { year: "1929", name: "Buñuel & Dalí", work: "Un perro andaluz", movement: "SURREALISMO", note: "Una navaja, un ojo, una nube que cruza la luna. Lógica de sueño." },
  { year: "1943", name: "Maya Deren", work: "Meshes of the Afternoon", movement: "CINE EXPERIMENTAL", note: "Una llave, una flor, un espejo-rostro. El cine underground americano nace aquí." },
  { year: "1960", name: "Jean-Luc Godard", work: "Al final de la escapada", movement: "NOUVELLE VAGUE", note: "Jump cuts, cámara en mano y París como set. Rompe la gramática del cine." },
  { year: "1982", name: "Ridley Scott", work: "Blade Runner", movement: "CIBERPUNK", note: "Neón, lluvia y replicantes: la ciudad posmoderna como pastiche." },
  { year: "1986", name: "David Lynch", work: "Terciopelo azul", movement: "NEO-NOIR", note: "Bajo el césped perfecto de los suburbios, una oreja cortada." },
  { year: "1995", name: "Von Trier & Vinterberg", work: "Dogma 95", movement: "MANIFIESTO", note: "Voto de castidad: cámara en mano, sonido directo, cero artificio." },
]

const musica: Ref[] = [
  { year: "1913", name: "Luigi Russolo", work: "El arte de los ruidos", movement: "FUTURISMO", note: "Los intonarumori: máquinas para hacer música con el ruido de la ciudad." },
  { year: "1952", name: "John Cage", work: "4′33″", movement: "INDETERMINACIÓN", note: "Un pianista no toca nada. La obra es el silencio, y el público." },
  { year: "1967", name: "The Velvet Underground", work: "& Nico", movement: "PROTO-PUNK", note: "Con la banana de Warhol en portada. Pocos la compraron; todos formaron una banda." },
  { year: "1976", name: "Philip Glass", work: "Einstein on the Beach", movement: "MINIMALISMO", note: "Cinco horas de ópera sin trama, con Robert Wilson en escena." },
  { year: "1977", name: "Kraftwerk", work: "Trans-Europe Express", movement: "ELECTRÓNICA", note: "El hombre-máquina. Sintetizadores, trenes y la semilla del techno." },
  { year: "1978", name: "Brian Eno", work: "Music for Airports", movement: "AMBIENT", note: "Música para ignorar tanto como para escuchar." },
  { year: "1981", name: "Laurie Anderson", work: "O Superman", movement: "PERFORMANCE", note: "Un vocoder y un «ha ha ha» en loop llegaron al número 2 en Reino Unido." },
]

export function Referentes() {
  const [tab, setTab] = useState<"arte" | "cine" | "musica">("arte")
  const rows = tab === "arte" ? arte : tab === "cine" ? cine : musica

  return (
    <section id="referentes" className="relative overflow-hidden bg-background px-ds-xl py-ds-3xl" data-oid="59d0afad28" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <Grain />
      <div className="relative mx-auto grid max-w-[1600px] grid-cols-12 gap-ds-xl" data-oid="779b1bec4d">
        {/* left: masthead + emblem */}
        <div className="col-span-12 lg:col-span-5" data-oid="7dcb256177">
          <p className="type-caption text-primary" data-oid="3e8cfb456b">CAPÍTULO 01.5 // ARCHIVO DE VANGUARDIA</p>
          <h2 className="type-display mt-ds-md text-[7rem] text-foreground" data-oid="aa435c4c74">Los que rompieron todo primero</h2>
          <p className="type-body mt-ds-lg max-w-[440px] text-muted-foreground" data-oid="60334e65c7">De Dadá a Dogma 95: un siglo de manifiestos, tijeras, ruido y cortes de montaje. Trece imprime para quien sigue su ejemplo.</p>

          <div className="relative mt-ds-2xl h-[360px] w-full max-w-[460px]" data-oid="2807d8df20">
            <div className="absolute left-0 top-0 h-[220px] w-[220px] rotate-[-4deg] bg-foreground shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)]" data-oid="466fb94198" />
            <p className="absolute left-ds-md top-[228px] rotate-[-4deg] font-label text-[10px] tracking-[0.24em] text-foreground" data-oid="13dd5abdb5">FIG. Ø — CUADRADO NEGRO, 1915</p>
            <div className="absolute right-[6%] top-[40px] h-[180px] w-[180px] rounded-full bg-accent mix-blend-multiply" data-oid="e015a68934" />
            <div className="absolute right-0 top-[150px] h-[150px] w-[150px] rotate-[8deg] bg-secondary" data-oid="652290bb14" />
            <p className="absolute bottom-0 left-[30%] rotate-[3deg] bg-primary px-ds-md py-ds-sm font-display text-[2rem] font-black italic leading-none text-primary-foreground" data-oid="bd21fad9d7">Dadá no significa nada.</p>
          </div>
        </div>

        {/* right: tabs + ledger */}
        <div className="ds-tabs col-span-12 lg:col-span-7" data-oid="fb14d2fbd7">
          <div role="tablist" aria-label="Disciplinas" className="ds-tab-list" data-oid="95ed282eb5">
            <button type="button" role="tab" aria-selected={tab === "arte"} onClick={() => setTab("arte")} className="ds-tab" data-oid="9d0783984d">
              <Palette className="h-4 w-4" data-oid="e95a9190d1" />
              ARTE
            </button>
            <button type="button" role="tab" aria-selected={tab === "cine"} onClick={() => setTab("cine")} className="ds-tab" data-oid="8e90691eb4">
              <Clapperboard className="h-4 w-4" data-oid="628f52c0af" />
              CINE
            </button>
            <button type="button" role="tab" aria-selected={tab === "musica"} onClick={() => setTab("musica")} className="ds-tab" data-oid="baf918f941">
              <Disc3 className="h-4 w-4" data-oid="2a2c0e2748" />
              MÚSICA
            </button>
          </div>

          <ol role="tabpanel" className="ds-tab-panel mt-ds-lg border-t-2 border-foreground" data-oid="1b721c8e3e">
            {rows.map((ref, index) => (
              <li key={ref.name} className="group grid grid-cols-12 items-baseline gap-ds-md border-b border-foreground/30 py-ds-lg hover:bg-secondary" data-oid="aae6475595" data-oid-shared="true" data-oid-instance-targetable="true">
                <span className="col-span-2 font-display text-[2.75rem] font-black leading-none text-primary group-hover:text-foreground" data-oid="aa99947518" data-oid-shared="true" data-oid-instance-targetable="true">{ref.year}</span>
                <div className="col-span-6" data-oid="489ca724b5" data-oid-shared="true" data-oid-instance-targetable="true">
                  <h3 className="type-heading text-[1.875rem] text-foreground" data-oid="8c23317cba" data-oid-shared="true" data-oid-instance-targetable="true">{ref.name}</h3>
                  <p className="type-body mt-ds-xs text-muted-foreground" data-oid="88f4ca9490" data-oid-shared="true" data-oid-instance-targetable="true">{ref.note}</p>
                </div>
                <div className="col-span-4 text-right" data-index={index} data-oid="2d7c83266b" data-oid-shared="true" data-oid-instance-targetable="true">
                  <p className="font-display text-[1.25rem] font-semibold italic text-foreground" data-oid="a5023fea14" data-oid-shared="true" data-oid-instance-targetable="true">{ref.work}</p>
                  <span className="type-caption mt-ds-xs inline-block bg-foreground px-ds-sm py-ds-xs text-background" data-oid="0e6937d853" data-oid-shared="true" data-oid-instance-targetable="true">{ref.movement}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
