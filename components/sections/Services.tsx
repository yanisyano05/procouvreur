import type { ComponentType } from "react";
import CarouselRaw from "@/components/Carousel";
import { SectionHeading } from "./SectionHeading";
import { SERVICES } from "@/lib/site-content";

type CarouselItem = {
  id: number;
  image: string;
  title: string;
  description: string;
};

type CarouselProps = {
  items: CarouselItem[];
  baseWidth?: number;
  aspectRatio?: number;
  peek?: number;
  gap?: number;
  radius?: number;
  frame?: boolean;
  effect?: "tilt" | "slide" | "scale" | "fade" | "cube";
  indicator?: "dots" | "bars" | "counter" | "none";
  arrows?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
  theme?: "dark" | "light";
  className?: string;
};

// Composant tiers en .jsx (non typé) → cast sur les props qu'on utilise.
const Carousel = CarouselRaw as unknown as ComponentType<CarouselProps>;

// Les 2 photos fournies, réutilisées en alternance.
const PHOTOS = ["/services/toiture-1.jpg", "/services/toiture-2.jpg"];

const items: CarouselItem[] = SERVICES.map((service, i) => ({
  id: i + 1,
  image: PHOTOS[i % PHOTOS.length],
  title: service.title,
  description: service.text,
}));

export function Services() {
  return (
    <section
      id="services"
      className="bg-background overflow-x-clip px-4 py-20 md:px-8 md:py-28 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Prestations"
          title="Nos services de couverture"
          description="Du diagnostic à la réception, nous prenons en charge l'ensemble de vos travaux de toiture."
        />

        <div className="mt-12 flex justify-center">
          {/* Preset React Bits « Highlights » + overrides : effect slide, aspectRatio 1.45 */}
          <Carousel
            items={items}
            baseWidth={820}
            aspectRatio={1.45}
            peek={160}
            radius={20}
            frame={false}
            effect="slide"
            indicator="bars"
            arrows
            autoplay
            autoplayDelay={4000}
            pauseOnHover
            loop
            theme="light"
          />
        </div>
      </div>
    </section>
  );
}
