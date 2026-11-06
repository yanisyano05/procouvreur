"use client";

import { FlutedGlass } from "@paper-design/shaders-react";
import { cn } from "@/lib/utils";

/**
 * Fond cannelé en WebGL, partagé par le hero et la section Process.
 * Réglages repris du block Solace UI hero-section-8 : des stries verticales
 * très diffuses qui accrochent la lumière sans masquer le contenu posé dessus.
 *
 * Isolé en composant client pour rester utilisable depuis un Server Component.
 */
export function FlutedBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 z-0", className)}
    >
      <FlutedGlass
        size={0.89}
        shape="lines"
        angle={0}
        distortionShape="prism"
        distortion={0.5}
        shift={0}
        blur={0}
        edges={0.25}
        stretch={0}
        scale={1.11}
        fit="cover"
        highlights={0.1}
        shadows={0.2}
        grainMixer={0.1}
        grainOverlay={0.1}
        colorBack="#00000000"
        colorHighlight="#FFFFFF"
        colorShadow="#000000"
        className="h-full w-full bg-transparent"
      />
    </div>
  );
}
