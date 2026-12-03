import { useState } from "react"
import { Plus } from "lucide-react"

const faqs = [
  { q: "¿Qué tamaño tienen los pósters?", a: "Trece imprime en A5 (148 × 210 mm) desde rollo continuo. Puedes encadenar hojas para crear murales de 2, 4 o 9 piezas que encajan perfecto." },
  { q: "¿Necesito una app especial?", a: "Sí, Trece Studio es gratuita para iOS y Android. Se conecta por Bluetooth 5.3 y también acepta archivos directos desde tu galería." },
  { q: "¿Cuánto dura la batería?", a: "Unas 60 impresiones por carga. Se recarga por USB-C en 90 minutos y puedes imprimir mientras carga." },
  { q: "¿Los cartuchos son recargables?", a: "Sí. Cada cartucho de pigmento vegetal rinde 120 pósters y puedes rellenarlo con nuestros frascos o devolverlo para reciclaje gratis." },
  { q: "¿Cuándo llega mi Trece?", a: "Los envíos de la Edición 01 salen el 13 de marzo. Pedidos posteriores se despachan en 5 días hábiles." },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative bg-secondary px-ds-xl py-ds-3xl" data-oid="a68f9d72b7" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-ds-xl" data-oid="dd476e3b38">
        <div className="col-span-12 lg:col-span-4" data-oid="e7ae71d60b">
          <p className="type-caption text-foreground" data-oid="2466ab3878">CAPÍTULO 04 // FAQ</p>
          <h2 className="type-display mt-ds-md text-[6.5rem] text-foreground" data-oid="36b94b462f">Preguntas sueltas</h2>
          <p className="type-body mt-ds-lg max-w-[320px] text-foreground/80" data-oid="ea641e8b4d">Lo que nos preguntan en cada feria, pegado aquí para que no tengas que gritar.</p>
        </div>
        <ul className="col-span-12 border-t-2 border-foreground lg:col-span-7 lg:col-start-6" data-oid="c974d030f2">
          {faqs.map((item, index) => (
            <li key={item.q} className="border-b-2 border-foreground" data-oid="7dae9f7c33" data-oid-shared="true" data-oid-instance-targetable="true">
              <button
                type="button"
                aria-expanded={open === index}
                onClick={() => setOpen(open === index ? null : index)}
                className="group flex w-full items-center justify-between gap-ds-lg py-ds-lg text-left" data-oid="dd6c09324e" data-oid-shared="true" data-oid-instance-targetable="true"
              >
                <span className="type-heading text-[2rem] text-foreground group-hover:text-primary" data-oid="edb8972a76" data-oid-shared="true" data-oid-instance-targetable="true">{item.q}</span>
                <Plus className="h-7 w-7 shrink-0 text-foreground transition-transform duration-300 group-aria-expanded:rotate-45" data-oid="3129b7b330" data-oid-shared="true" data-oid-instance-targetable="true" />
              </button>
              <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 data-[open=true]:grid-rows-[1fr]" data-open={open === index} data-oid="402a1e0609" data-oid-shared="true" data-oid-instance-targetable="true">
                <div className="overflow-hidden" data-oid="c21ab732ea" data-oid-shared="true" data-oid-instance-targetable="true">
                  <p className="type-body max-w-[620px] pb-ds-lg text-foreground/80" data-oid="7392e8da1a" data-oid-shared="true" data-oid-instance-targetable="true">{item.a}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
