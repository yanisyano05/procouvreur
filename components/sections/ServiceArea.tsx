import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Sparkle,
} from "lucide-react";
import { LogosCarousel } from "@/components/ui/logos-carousel";
import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";
import { SITE, ZONES } from "@/lib/site-content";

/**
 * Zone d'intervention façon preuve sociale : trois rangées de communes qui se
 * renouvellent en vague, sur une grille bordée à séparateurs pointillés.
 * Agencement repris de la section « On intervient à » de yuxdev-platform.
 *
 * Le damier ambre est un calque STATIQUE posé derrière le carousel : seules les
 * communes défilent, jamais le fond. Les rangées alternent les colonnes teintées.
 */

const COLUMN_COUNT = 4;

/** Colonnes teintées selon la parité (base 1) : « paires » = 2ᵉ et 4ᵉ. */
function isWarmColumn(column: number, warm: "paires" | "impaires") {
  return warm === "paires" ? column % 2 === 1 : column % 2 === 0;
}

/**
 * Marques aux intersections d'un séparateur horizontal et des lignes verticales
 * (25 / 50 / 75 % en grille 4 colonnes). Posées sur le trait avec un fond opaque
 * pour le « couper » proprement. Desktop uniquement : en dessous la grille
 * repasse à 2 colonnes et les intersections ne tombent plus au même endroit.
 */
function IntersectionMarks() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-30 hidden -translate-y-1/2 @2xl:block"
    >
      {[25, 50, 75].map((x) => (
        <span
          key={x}
          className="text-accent-warm bg-background absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1"
          style={{ left: `${x}%` }}
        >
          <Sparkle className="size-3.5 fill-current" />
        </span>
      ))}
    </div>
  );
}

function CityRow({
  cities,
  warm,
  direction = "ltr",
}: {
  cities: readonly string[];
  warm: "paires" | "impaires";
  direction?: "ltr" | "rtl";
}) {
  return (
    <div className="relative">
      {/* Damier statique : une cellule par colonne, teintée selon la parité. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 grid grid-cols-2 @2xl:grid-cols-4"
      >
        {Array.from({ length: COLUMN_COUNT }, (_, col) => (
          <div
            key={col}
            className={cn(isWarmColumn(col, warm) && "bg-accent-warm/10")}
          />
        ))}
      </div>

      <LogosCarousel
        columnCount={COLUMN_COUNT}
        direction={direction}
        className="relative z-10 [--column-count:2] @2xl:[--column-count:4]"
      >
        {cities.map((city) => (
          <span
            key={city}
            className="text-primary flex size-full items-center justify-center px-2 py-6 text-center text-base font-bold tracking-tight md:text-xl"
          >
            {city}
          </span>
        ))}
      </LogosCarousel>
    </div>
  );
}

/**
 * Bande de contact : pastille en haut à gauche, énoncé en gros ancré en bas,
 * largeurs inégales qui s'élargissent vers la carte d'action.
 */
/** Insécables autour des tirets de plage : « 8h – 19h » ne doit jamais se couper. */
const keepRanges = (line: string) => line.replaceAll(" – ", " – ");

// Les énoncés sont découpés en lignes explicites plutôt que laissés au retour
// automatique, qui coupait « — Gironde (33) » en début de ligne et scindait les
// plages horaires. Les séparateurs viennent de SITE : une seule source.
const CONTACT_CARDS = [
  {
    icon: Phone,
    label: "Téléphone",
    lines: [SITE.phoneDisplay.replaceAll(" ", " ")],
    href: SITE.phoneHref,
  },
  {
    icon: MapPin,
    label: "Secteur",
    lines: SITE.address.split(" — "),
    href: undefined,
  },
  {
    icon: Clock,
    label: "Horaires",
    lines: SITE.hours.split(" · ").map(keepRanges),
    href: undefined,
  },
];

export function ServiceArea() {
  return (
    <section id="zone" className="bg-muted/40 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="left"
          eyebrow="Zone d'intervention"
          title="On intervient à"
          description="Basés au cœur de la métropole, nous intervenons rapidement sur Bordeaux, ses communes alentour et une large périphérie girondine."
        />

        <div className="@container mt-10">
          <div className="border-border bg-background relative overflow-hidden rounded-3xl border">
            {/* Guides pointillés entre les colonnes, au-dessus du damier. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 grid grid-cols-2 @2xl:grid-cols-4"
            >
              <div className="border-border border-r border-dashed" />
              <div className="border-border border-r border-dashed @max-2xl:hidden" />
              <div className="border-border border-r border-dashed @max-2xl:hidden" />
            </div>

            <CityRow cities={ZONES.slice(0, 8)} warm="impaires" />
            <div className="border-border relative border-t">
              <IntersectionMarks />
              <CityRow cities={ZONES.slice(8, 16)} warm="paires" direction="rtl" />
            </div>
            <div className="border-border relative border-t">
              <IntersectionMarks />
              <CityRow cities={ZONES.slice(16, 24)} warm="impaires" />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_CARDS.map(({ icon: Icon, label, lines, href }) => {
            const Card = href ? "a" : "div";
            return (
              <Card
                key={label}
                href={href}
                className="border-border bg-background group flex min-h-[220px] flex-col justify-between rounded-2xl border p-5 md:min-h-[260px]"
              >
                <span className="bg-accent-warm/15 text-primary inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium">
                  <Icon className="text-accent-warm-foreground size-4 shrink-0" aria-hidden />
                  {label}
                </span>
                <p
                  className={cn(
                    "text-primary mt-10 text-xl leading-snug font-bold tracking-tight underline-offset-4",
                    href && "group-hover:underline",
                  )}
                >
                  {lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </Card>
            );
          })}

          <a
            href="#contact"
            className="bg-accent-warm text-accent-warm-foreground group flex min-h-[220px] flex-col justify-between rounded-2xl p-5 transition-transform duration-150 ease-out hover:-translate-y-0.5 md:min-h-[260px]"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-black/10 px-3 py-1.5 text-sm font-medium">
              <MessageCircle className="size-4 shrink-0" aria-hidden />
              Un projet ?
            </span>
            <p className="mt-10 inline-flex items-center gap-2 text-xl leading-snug font-bold tracking-tight text-balance">
              Demandez votre devis gratuit
              <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
