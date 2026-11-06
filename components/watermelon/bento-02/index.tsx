"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  RgeBadge,
  DecennaleTimeline,
  RcProRain,
  MateriauxLayers,
} from "./widgets";

interface Bento2Props {
  className?: string;
}

// Style de carte bento repris du block watermelon bento-02.
const bentoCardClass = cn(
  "group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl bg-muted p-6 lg:p-7 duration-300 antialiased",
  "shadow-[inset_0_0_2px_2px_rgba(255,255,255,1),inset_0_0_0_1px_rgba(0,0,0,0.2),0px_0px_0px_1px_rgba(0,0,0,0.08),0px_1px_2px_-1px_rgba(0,0,0,0.08),0px_2px_4px_0px_rgba(0,0,0,0.06)]",
);

const CARDS = [
  {
    span: "md:col-span-2",
    Widget: RgeBadge,
    title: "Certifié RGE Qualibat",
    text: "Un gage de sérieux reconnu par l'État, qui ouvre droit aux aides à la rénovation énergétique sous conditions.",
  },
  {
    span: "md:col-span-1",
    Widget: DecennaleTimeline,
    title: "Garantie décennale",
    text: "Tous nos chantiers sont couverts pendant 10 ans après réception.",
  },
  {
    span: "md:col-span-1",
    Widget: RcProRain,
    title: "Responsabilité civile Pro",
    text: "Vous êtes protégé en cas de dommage, du premier au dernier jour.",
  },
  {
    span: "md:col-span-2",
    Widget: MateriauxLayers,
    title: "Matériaux certifiés",
    text: "De la charpente aux tuiles, chaque couche est posée avec des matériaux tracés et de marques reconnues.",
  },
];

export default function Bento2({ className }: Bento2Props) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-3",
        className,
      )}
    >
      {CARDS.map((card, i) => {
        const { Widget } = card;
        return (
          <div
            key={card.title}
            className={cn(bentoCardClass, card.span)}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <Widget active={hovered === i} />

            <div className="relative z-10 flex flex-col gap-2 pt-5">
              <h3 className="text-foreground text-xl font-semibold">
                {card.title}
              </h3>
              <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
                {card.text}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
