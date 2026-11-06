import { STATS } from "@/lib/site-content";

// Bande de stats en bas du hero. Dividers 1px obtenus par gap-px sur fond border,
// coins arrondis via overflow-hidden. Valeurs telles quelles (pas de count-up :
// "5/5" et "RGE" ne sont pas des nombres).
export function HeroStats() {
  return (
    <div className="relative z-40 mx-auto mt-16 w-full max-w-6xl px-4 pb-12 sm:px-6">
      <dl className="bg-border grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/40 shadow-sm backdrop-blur sm:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="bg-white/70 px-6 py-7 text-center sm:text-left"
          >
            <dt className="text-primary text-3xl font-bold tracking-tight tabular-nums md:text-4xl">
              {s.value}
            </dt>
            <dd className="text-muted-foreground mt-1.5 text-sm">{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
