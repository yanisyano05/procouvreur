import type { ComponentType } from "react";
import {
  ArrowRight,
  BadgeCheck,
  FileCheck2,
  MapPin,
  Users,
  Zap,
  type LucideProps,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { WHY_POINTS } from "@/lib/site-content";

// Résolution des noms d'icônes stockés dans site-content vers les composants lucide.
const ICONS: Record<string, ComponentType<LucideProps>> = {
  MapPin,
  Zap,
  Users,
  FileCheck2,
  BadgeCheck,
};

export function WhyUs() {
  return (
    <section id="pourquoi" className="bg-muted/40 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        {/* Colonne gauche épinglée : reste fixe pendant que les cartes défilent */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="Pourquoi nous"
            title="Un artisan local, fiable et transparent"
            description="Nous connaissons les toitures de la région et leurs contraintes. Chaque chantier est suivi avec rigueur, du premier contact à la réception."
          />

          <a
            href="#contact"
            className="bg-accent-warm text-accent-warm-foreground group mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-[15px] font-semibold shadow-lg transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0"
          >
            Demander un devis gratuit
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Colonne droite : pile de cartes qui défile */}
        <div className="flex flex-col gap-16">
          {WHY_POINTS.map((point, i) => {
            const Icon = ICONS[point.icon];
            return (
              <article
                key={point.title}
                className="group border-border bg-card relative overflow-hidden rounded-3xl border shadow-sm transition-shadow duration-200 hover:shadow-lg"
              >
                <div className="flex flex-col gap-6 p-8 sm:flex-row sm:items-center sm:gap-10 sm:p-10 md:p-12">
                  <div className="flex-1">
                    <span className="text-muted-foreground bg-muted inline-flex rounded-md px-2.5 py-1 font-mono text-sm font-semibold tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-primary mt-5 text-2xl font-semibold md:text-3xl">
                      {point.title}
                    </h3>
                    <p className="text-muted-foreground mt-3 text-base leading-relaxed md:text-lg">
                      {point.text}
                    </p>
                  </div>

                  <div className="bg-primary relative grid aspect-square w-full shrink-0 place-items-center overflow-hidden rounded-2xl sm:w-48 lg:w-56">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,color-mix(in_oklch,var(--accent-warm)_35%,transparent),transparent_60%)]"
                    />
                    {Icon && (
                      <Icon className="text-accent-warm relative z-10 size-14 transition-transform duration-200 group-hover:scale-110" />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
