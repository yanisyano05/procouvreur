"use client";

import { motion } from "motion/react";
import { Umbrella } from "lucide-react";

type WidgetProps = { active: boolean };

/* Carte 1 — RGE Qualibat : sceau animé + aides */
export function RgeBadge({ active }: WidgetProps) {
  const chips = ["MaPrimeRénov'", "CEE", "éco-PTZ"];
  return (
    <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-5">
      <div className="relative flex size-24 items-center justify-center">
        <motion.span
          aria-hidden
          className="border-accent-warm/40 absolute inset-0 rounded-full border-2 border-dashed"
          animate={active ? { rotate: 360 } : { rotate: 0 }}
          transition={
            active
              ? { duration: 8, repeat: Infinity, ease: "linear" }
              : { duration: 0.4 }
          }
        />
        <div className="bg-primary text-primary-foreground relative flex size-16 items-center justify-center rounded-full">
          <span className="text-sm font-bold tracking-wide">RGE</span>
          <svg
            viewBox="0 0 24 24"
            className="absolute -right-1 -bottom-1 size-7"
            fill="none"
            aria-hidden
          >
            <circle cx="12" cy="12" r="11" className="fill-accent-warm" />
            <motion.path
              d="M7 12.5l3.2 3.2L17 9"
              className="stroke-accent-warm-foreground"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: active ? 1 : 0 }}
              transition={{ duration: 0.5 }}
            />
          </svg>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {chips.map((c, i) => (
          <motion.span
            key={c}
            className="border-border bg-background text-primary rounded-full border px-2.5 py-1 text-[11px] font-medium"
            initial={{ opacity: 0.5, y: 8 }}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 0 }}
            transition={{
              delay: active ? 0.15 + i * 0.1 : 0,
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
          >
            {c}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

/* Carte 2 — Garantie décennale : 10 ans en barres */
export function DecennaleTimeline({ active }: WidgetProps) {
  return (
    <div className="relative z-10 flex flex-1 flex-col justify-center gap-4">
      <div className="flex items-baseline gap-1.5">
        <span className="text-primary text-5xl font-bold tabular-nums">10</span>
        <span className="text-muted-foreground text-sm font-medium">
          ans garantis
        </span>
      </div>
      <div className="flex h-16 items-end gap-1">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="bg-accent-warm w-full rounded-t-sm"
            initial={{ height: 8 + i * 4, opacity: 0.3 }}
            animate={
              active
                ? { height: 8 + i * 4, opacity: 1 }
                : { height: 8 + i * 4, opacity: 0.3 }
            }
            transition={{
              delay: active ? i * 0.07 : 0,
              type: "spring",
              stiffness: 260,
              damping: 18,
            }}
          />
        ))}
      </div>
      <span className="text-muted-foreground text-[11px]">
        Tous chantiers couverts, de l&rsquo;an 1 à l&rsquo;an 10.
      </span>
    </div>
  );
}

/* Carte 3 — RC Pro : pluie déviée par le bouclier */
export function RcProRain({ active }: WidgetProps) {
  const drops = ["left-[20%]", "left-[40%]", "left-[60%]", "left-[80%]"];
  return (
    <div className="relative z-10 flex flex-1 items-center justify-center">
      <div className="pointer-events-none absolute inset-0">
        {drops.map((pos, i) => (
          <motion.span
            key={pos}
            aria-hidden
            className={`bg-accent-warm absolute top-3 ${pos} h-3 w-1 rounded-full`}
            initial={{ y: -16, opacity: 0 }}
            animate={
              active ? { y: [-16, 40], opacity: [0, 1, 0] } : { y: -16, opacity: 0 }
            }
            transition={
              active
                ? {
                    duration: 1.1,
                    repeat: Infinity,
                    delay: i * 0.22,
                    ease: "easeIn",
                  }
                : { duration: 0.3 }
            }
          />
        ))}
      </div>
      <motion.div
        className="bg-primary text-primary-foreground relative z-10 flex size-16 items-center justify-center rounded-2xl"
        animate={active ? { y: [0, -3, 0] } : { y: 0 }}
        transition={
          active
            ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      >
        <Umbrella className="size-7" />
      </motion.div>
    </div>
  );
}

/* Carte 4 — Matériaux : coupe de toiture qui s'écarte */
export function MateriauxLayers({ active }: WidgetProps) {
  const layers = [
    { label: "Tuiles / ardoises", tone: "bg-accent-warm text-accent-warm-foreground" },
    { label: "Écran sous-toiture", tone: "bg-primary/80 text-primary-foreground" },
    { label: "Liteaux", tone: "bg-primary/60 text-primary-foreground" },
    { label: "Charpente traitée", tone: "bg-primary text-primary-foreground" },
  ];
  return (
    <div className="relative z-10 flex flex-1 items-center justify-center">
      <div className="flex w-full max-w-xs flex-col gap-1.5">
        {layers.map((l, i) => (
          <motion.div
            key={l.label}
            className={`flex items-center justify-between rounded-lg px-3 py-2 text-[11px] font-semibold ${l.tone}`}
            initial={{ y: (layers.length - 1 - i) * -7, opacity: 0.85 }}
            animate={
              active
                ? { y: 0, opacity: 1 }
                : { y: (layers.length - 1 - i) * -7, opacity: 0.85 }
            }
            transition={{
              delay: active ? i * 0.06 : 0,
              type: "spring",
              stiffness: 240,
              damping: 20,
            }}
          >
            <span>{l.label}</span>
            <motion.span
              className="font-mono text-[10px] opacity-70"
              initial={{ opacity: 0, x: -4 }}
              animate={active ? { opacity: 0.8, x: 0 } : { opacity: 0, x: -4 }}
              transition={{ delay: active ? 0.2 + i * 0.06 : 0 }}
            >
              certifié
            </motion.span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
