import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { REVIEWS } from "@/lib/site-content";

export default function Testimonials2() {
  return (
    <section
      id="avis"
      className="theme-injected bg-background px-4 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl text-center">
        <span className="text-accent-warm-foreground bg-accent-warm/15 inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase">
          Avis clients
        </span>
        <h2 className="text-foreground mt-4 text-3xl font-semibold md:text-4xl">
          Ce que disent nos clients
        </h2>

        <p className="text-muted-foreground mx-auto mt-4 max-w-2xl">
          Des dizaines de clients satisfaits à Bordeaux et en Gironde.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((t, i) => (
            <Card
              key={i}
              className="group border-primary/20 from-primary/30 to-primary/25 relative z-0 h-full overflow-hidden rounded-4xl border bg-gradient-to-b p-2 text-left ring-0"
            >
              <CardContent className="relative z-10 flex h-full flex-col rounded-3xl bg-white px-5 py-5 shadow-[0_0_4px_2px_rgba(0,0,0,0.04),0_0_0px_1px_rgba(0,0,0,0.05),inset_0_1px_4px_1px_rgba(255,255,255,1)]">
                <div className="mb-4 flex items-center gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="fill-primary text-primary h-4 w-4"
                    />
                  ))}
                </div>

                <p className="text-foreground flex-1 text-base leading-relaxed">
                  «&nbsp;{t.text}&nbsp;»
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <Avatar className="bg-primary/10 h-9 w-9 rounded-lg">
                    <AvatarFallback className="bg-transparent text-xs font-semibold">
                      {t.fallback}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-foreground text-sm font-medium">
                    {t.name}
                    <span className="text-muted-foreground font-normal">
                      {" "}
                      · {t.city}
                    </span>
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
