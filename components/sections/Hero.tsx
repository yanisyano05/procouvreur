"use client";

import { motion } from "motion/react";
import { FlutedBackdrop } from "@/components/ui/fluted-backdrop";
import { HeroQuoteForm } from "./HeroQuoteForm";
import { HeroStats } from "./HeroStats";
import { REVIEWS, SITE } from "@/lib/site-content";

// Structure reprise du block Solace UI hero-section-8 : dégradé vertical piloté par
// --color-primary, shader FlutedGlass en fond, colonne texte à gauche. Le visuel
// de droite est remplacé par un formulaire court (demande projet).
export function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen w-full overflow-hidden antialiased [font-synthesis:none] [--color-primary:var(--primary)] bg-linear-to-b from-(--color-primary) to-white"
    >
      {/* Fond shader */}
      <FlutedBackdrop />

      {/* Contenu */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-4 pt-28 sm:px-6 md:pt-32 lg:flex-row lg:items-start lg:gap-2 lg:pt-40">
        {/* Colonne gauche — texte et actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-20 flex w-full shrink-0 flex-col items-center text-center lg:w-1/2 lg:items-start lg:text-left"
        >
          <h1 className="mb-5 max-w-[600px] text-4xl leading-[1.1] font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
            Votre toiture entre de bonnes mains
          </h1>

          <p className="mb-8 max-w-lg text-base leading-relaxed font-light text-white/50 md:text-lg lg:text-xl">
            Rénovation de toiture, démoussage, traitement de charpente, pose de
            fenêtres de toit et ravalement de façade. {SITE.baseline}.
          </p>

          <div className="mb-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row md:w-auto lg:justify-start">
            <a
              href="#contact"
              className="inline-flex h-[48px] w-full items-center justify-center rounded-xl bg-black text-lg font-light text-white shadow-[inset_3px_3px_3px_rgba(242,242,242,0.3),inset_-3px_-3px_3px_rgba(242,242,242,0.3)] transition-transform hover:scale-105 active:scale-95 sm:w-[180px]"
            >
              Devis gratuit
            </a>

            <a
              href={SITE.phoneHref}
              className="inline-flex h-[48px] w-full items-center justify-center rounded-xl border-[1.5px] border-black bg-transparent text-lg font-light text-black transition-all hover:scale-105 hover:bg-black/5 active:scale-95 sm:w-[180px]"
            >
              {SITE.phoneDisplay}
            </a>
          </div>

          {/* Preuve sociale */}
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {REVIEWS.slice(0, 5).map((review) => (
                <div
                  key={review.name}
                  aria-hidden
                  className="bg-primary text-primary-foreground relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-white/60 text-xs font-semibold"
                >
                  {review.fallback}
                </div>
              ))}
            </div>
            {/* Solace utilise text-black/30 sur un dégradé lavande clair ; illisible sur notre navy. */}
            <p className="text-primary/70 max-w-[200px] text-left text-sm leading-tight font-light md:text-base">
              Plus de 500 chantiers réalisés en Gironde
            </p>
          </div>
        </motion.div>

        {/* Colonne droite — formulaire court */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="relative flex w-full justify-center lg:ml-8 lg:w-1/2 lg:justify-end xl:ml-16"
        >
          <div className="w-full max-w-[460px]">
            <HeroQuoteForm />
          </div>
        </motion.div>
      </div>

      {/* Bande de stats, posée en bas du hero */}
      <HeroStats />

      {/* Dégradé de fondu bas */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-30 h-32 w-full bg-linear-to-t from-white to-transparent md:h-48" />
    </section>
  );
}
