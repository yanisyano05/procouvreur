import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "./SectionHeading";
import { PRICING } from "@/lib/site-content";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="tarifs" className="bg-background px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Tarifs"
          title="Des tarifs clairs et indicatifs"
          description="Chaque devis est personnalisé après diagnostic. Voici quelques repères de prix."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRICING.map((p) => (
            <Card
              key={p.title}
              className={cn(
                "relative overflow-visible rounded-3xl",
                p.featured
                  ? "border-accent-warm ring-accent-warm/30 border-2 ring-4"
                  : "border-border/70",
              )}
            >
              {p.featured && (
                <Badge className="bg-accent-warm text-accent-warm-foreground absolute -top-3 left-1/2 -translate-x-1/2">
                  Recommandé
                </Badge>
              )}
              <CardContent className="flex flex-col gap-4 p-8 text-center">
                <h3 className="text-primary text-lg font-semibold">{p.title}</h3>
                <p className="text-primary flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">{p.price}</span>
                  <span className="text-muted-foreground text-sm">{p.unit}</span>
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {p.text}
                </p>
                <a
                  href="#contact"
                  className={cn(
                    "mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors",
                    p.featured
                      ? "bg-accent-warm text-accent-warm-foreground hover:brightness-95"
                      : "bg-primary text-primary-foreground hover:bg-primary/90",
                  )}
                >
                  <Check className="size-4" />
                  Demander un devis
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-muted-foreground mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed">
          Prix indicatifs donnés à titre d&rsquo;information. Le devis définitif
          dépend de l&rsquo;état de la toiture, de l&rsquo;accessibilité et des
          matériaux choisis.
        </p>
      </div>
    </section>
  );
}
