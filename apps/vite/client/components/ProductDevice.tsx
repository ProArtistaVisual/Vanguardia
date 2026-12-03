import { cn } from "@vibe/ui"

type Props = {
  className?: string
  variant?: "cobalt" | "acid" | "vermilion"
  showPoster?: boolean
}

/** Stylized placeholder of the TRECE pocket poster press. Pure CSS shapes. */
export function ProductDevice({ className, variant = "cobalt", showPoster = true }: Props) {
  return (
    <div className={cn("relative aspect-[4/5] w-[340px]", className)} aria-hidden="true" data-oid="35c47f0a9c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:cbc2a719a82b|element:div" data-oid-classname-dynamic="true">
      {showPoster && (
        <div className="absolute left-[14%] top-[-46%] h-[62%] w-[72%] rotate-[-4deg] overflow-hidden border border-foreground/20 bg-background shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]" data-oid="9fcf3a5715" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_14px,rgba(0,0,0,0.04)_14px_15px)]" data-oid="bbac51563a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          <div className="absolute left-[8%] top-[8%] h-[46%] w-[58%] bg-accent mix-blend-multiply" data-oid="5e433cd485" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          <div className="absolute right-[6%] top-[22%] h-[52%] w-[46%] rounded-full bg-secondary mix-blend-multiply" data-oid="0379e96890" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          <div className="absolute bottom-[10%] left-[10%] h-[8%] w-[60%] bg-primary" data-oid="7b4fb865fa" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          <span className="absolute bottom-[22%] left-[10%] font-display text-[44px] font-black italic leading-none text-foreground" data-oid="b0b1f4b3ec" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">13</span>
          <span className="absolute right-[8%] top-[6%] font-label text-[7px] tracking-[0.24em] text-foreground" data-oid="4dc22463e1" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">TRECE // 01</span>
        </div>
      )}

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 h-[78%] rounded-xl shadow-[0_40px_80px_-30px_rgba(20,15,10,0.6),inset_0_-10px_0_rgba(0,0,0,0.18),inset_0_2px_0_rgba(255,255,255,0.25)]",
          variant === "cobalt" && "bg-primary",
          variant === "acid" && "bg-secondary",
          variant === "vermilion" && "bg-accent",
        )} data-oid="75a3d00027" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true"
      >
        <div className="absolute inset-x-[10%] top-[6%] h-[5%] rounded-full bg-foreground/80 shadow-[inset_0_3px_6px_rgba(0,0,0,0.6)]" data-oid="e224b18ad9" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        <div className="absolute left-[10%] top-[20%] h-[34%] w-[52%] rounded-md border-2 border-foreground/70 bg-foreground/90 p-ds-sm" data-oid="29544cb3dc" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="h-full w-full bg-[linear-gradient(135deg,var(--accent)_0_33%,var(--secondary)_33%_66%,var(--background)_66%)] opacity-90" data-oid="9a9ff08beb" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        </div>
        <div className="absolute right-[10%] top-[20%] flex h-[34%] w-[22%] flex-col justify-between" data-oid="d73c384e33" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="aspect-square w-full rounded-full border-4 border-foreground/80 bg-secondary shadow-[inset_0_-4px_0_rgba(0,0,0,0.2)]" data-oid="3e44d355df" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          <div className="aspect-square w-[70%] self-end rounded-full bg-accent shadow-[inset_0_-4px_0_rgba(0,0,0,0.25)]" data-oid="51efacaf1d" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        </div>
        <div className="absolute inset-x-[10%] bottom-[22%] grid grid-cols-6 gap-ds-xs" data-oid="366fdcc6c9" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
          <div className="h-2 rounded-full bg-foreground/40" data-oid="e8ed3f2cd4" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          <div className="h-2 rounded-full bg-foreground/40" data-oid="374303a040" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          <div className="h-2 rounded-full bg-foreground/40" data-oid="21d50b893e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          <div className="h-2 rounded-full bg-foreground/40" data-oid="5cf7361e7e" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          <div className="h-2 rounded-full bg-foreground/40" data-oid="7f4301a570" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
          <div className="h-2 rounded-full bg-foreground/40" data-oid="76cbc4cc87" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
        </div>
        <span className="absolute bottom-[7%] left-[10%] font-label text-[10px] font-bold tracking-[0.3em] text-background" data-oid="7e63a850ae" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">TRECE—01</span>
        <span className="absolute bottom-[7%] right-[10%] font-label text-[10px] tracking-[0.3em] text-background/70" data-oid="125fedd755" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">MX/26</span>
      </div>
    </div>
  )
}
