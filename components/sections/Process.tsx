"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type ComponentType,
  type PointerEvent,
} from "react";
import {
  ArrowLeftRight,
  CalendarDays,
  FileText,
  Hammer,
  Handshake,
  Phone,
  Search,
  type LucideProps,
} from "lucide-react";
import { FlutedBackdrop } from "@/components/ui/fluted-backdrop";
import { PROCESS } from "@/lib/site-content";

// Résolution des noms d'icônes stockés dans site-content vers les composants lucide.
const ICONS: Record<string, ComponentType<LucideProps>> = {
  Phone,
  Search,
  FileText,
  CalendarDays,
  Hammer,
  Handshake,
};

/** Largeur du fondu appliqué à un bord quand il reste de la piste de ce côté (px). */
const EDGE_FADE = 56;

/** Décroissance de l'inertie par frame après le relâchement. */
const FRICTION = 0.94;

/** En dessous de cette vitesse (px/frame), l'inertie s'arrête. */
const MIN_VELOCITY = 0.08;

/**
 * Aligne la piste pleine largeur sur le conteneur max-w-6xl (72rem) : au-delà de
 * cette largeur la marge suit le centrage du titre, en dessous elle retombe sur
 * le padding de la section.
 */
const TRACK_INSET =
  "px-[max(1rem,calc((100vw-72rem)/2))] md:px-[max(2rem,calc((100vw-72rem)/2))]";

type Step = (typeof PROCESS)[number];

function StepCard({ step }: { step: Step }) {
  const Icon = ICONS[step.icon];
  return (
    <li className="group border-primary-foreground/10 relative flex h-[440px] w-[320px] shrink-0 flex-col overflow-hidden rounded-[28px] border bg-[color-mix(in_oklch,var(--primary)_88%,white)] p-8 shadow-2xl shadow-black/30 sm:w-[360px]">
      <div
        aria-hidden
        className="via-primary-foreground/25 pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
      />

      <span className="bg-accent-warm/15 text-accent-warm w-fit rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase tabular-nums">
        Étape {step.step}
      </span>
      <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>
      <p className="text-primary-foreground/55 mt-3 text-sm leading-relaxed">
        {step.text}
      </p>

      {/* Coquille interne en creux qui porte l'icône */}
      <div className="border-primary-foreground/10 relative mt-auto grid aspect-[5/4] place-items-center overflow-hidden rounded-2xl border bg-[color-mix(in_oklch,var(--primary)_96%,white)]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,color-mix(in_oklch,var(--accent-warm)_32%,transparent),transparent_60%)]"
        />
        {Icon && (
          <Icon
            strokeWidth={1.3}
            className="text-accent-warm relative z-10 size-20 drop-shadow-[0_8px_24px_color-mix(in_oklch,var(--accent-warm)_40%,transparent)] transition-transform duration-200 group-hover:scale-105"
          />
        )}
      </div>
    </li>
  );
}

const EDGE_MASK =
  "linear-gradient(to right, transparent 0px, black var(--fade-l, 0px), black calc(100% - var(--fade-r, 0px)), transparent 100%)";

export function Process() {
  const trackRef = useRef<HTMLOListElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const drag = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startScroll: 0,
    lastX: 0,
    lastT: 0,
    velocity: 0,
  });
  const target = useRef<number | null>(null);
  const frame = useRef<number | null>(null);

  /**
   * Reporte la position de scroll sur le fondu des bords et la barre de
   * progression en écrivant directement dans le DOM. Passer par un état React
   * re-rendrait les six cartes à chaque frame de glissement : c'est précisément
   * ce qui saccadait.
   */
  const paint = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const progress = max > 0 ? el.scrollLeft / max : 0;

    const mask = maskRef.current;
    if (mask) {
      mask.style.setProperty("--fade-l", `${progress > 0.01 ? EDGE_FADE : 0}px`);
      mask.style.setProperty("--fade-r", `${progress < 0.99 ? EDGE_FADE : 0}px`);
    }
    if (barRef.current) {
      barRef.current.style.transform = `scaleX(${Math.max(progress, 0.08)})`;
    }
  }, []);

  const stopFrame = useCallback(() => {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
    }
  }, []);

  useEffect(() => {
    paint();
    return stopFrame;
  }, [paint, stopFrame]);

  /** Une seule écriture de scrollLeft par frame, pour ne pas marteler le layout. */
  function applyDrag() {
    frame.current = null;
    const el = trackRef.current;
    if (el && target.current !== null) el.scrollLeft = target.current;
  }

  // Déclarations de fonction et non useCallback : `glide` se rappelle elle-même,
  // ce qu'un `const` ne permet pas (accès avant déclaration).

  /** Inertie après le relâchement : la vitesse décroît jusqu'à l'arrêt ou un bord. */
  function glide() {
    const el = trackRef.current;
    if (!el) {
      frame.current = null;
      return;
    }
    const d = drag.current;
    d.velocity *= FRICTION;
    if (Math.abs(d.velocity) < MIN_VELOCITY) {
      frame.current = null;
      return;
    }
    const max = el.scrollWidth - el.clientWidth;
    const next = Math.min(max, Math.max(0, el.scrollLeft - d.velocity));
    el.scrollLeft = next;
    if (next <= 0 || next >= max) {
      frame.current = null;
      return;
    }
    frame.current = requestAnimationFrame(glide);
  }

  // Glisser-déposer à la souris. Le tactile et le trackpad gardent le
  // défilement natif du conteneur, qui a déjà sa propre inertie.
  function onPointerDown(e: PointerEvent<HTMLOListElement>) {
    const el = trackRef.current;
    if (!el || e.pointerType !== "mouse") return;
    stopFrame();
    const now = performance.now();
    drag.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      lastX: e.clientX,
      lastT: now,
      velocity: 0,
    };
    el.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent<HTMLOListElement>) {
    const d = drag.current;
    if (!d.active) return;
    e.preventDefault();

    target.current = d.startScroll - (e.clientX - d.startX);

    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    d.velocity = ((e.clientX - d.lastX) / dt) * 16;
    d.lastX = e.clientX;
    d.lastT = now;

    if (frame.current === null) frame.current = requestAnimationFrame(applyDrag);
  }

  function onPointerUp() {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;

    const el = trackRef.current;
    if (el?.hasPointerCapture(d.pointerId)) el.releasePointerCapture(d.pointerId);

    stopFrame();
    target.current = null;

    if (Math.abs(d.velocity) > 0.5) frame.current = requestAnimationFrame(glide);
  }

  return (
    <section
      id="process"
      className="bg-primary text-primary-foreground relative overflow-hidden px-4 py-20 md:px-8 md:py-28"
    >
      <FlutedBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl">
        <h2 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
          Le déroulement de votre chantier en six étapes
        </h2>
      </div>

      {/* Piste finie : six cartes, glissées à la souris ou au doigt, fondu
          seulement du côté où il reste quelque chose à voir. */}
      <div
        ref={maskRef}
        className="relative z-10 mt-12 -mx-4 md:-mx-8"
        style={{ maskImage: EDGE_MASK, WebkitMaskImage: EDGE_MASK }}
      >
        <ol
          ref={trackRef}
          tabIndex={0}
          aria-label="Étapes du déroulement du chantier"
          onScroll={paint}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className={`focus-visible:outline-accent-warm flex cursor-grab gap-6 overflow-x-auto overscroll-x-contain pb-2 select-none [-ms-overflow-style:none] [scroll-behavior:auto] [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-4 active:cursor-grabbing [&::-webkit-scrollbar]:hidden ${TRACK_INSET}`}
        >
          {PROCESS.map((step) => (
            <StepCard key={step.step} step={step} />
          ))}
        </ol>
      </div>

      {/* Repère de progression, aligné sur le titre */}
      <div className={`relative z-10 mt-8 flex items-center gap-4 ${TRACK_INSET}`}>
        <span className="text-primary-foreground/50 inline-flex items-center gap-2 text-sm">
          <ArrowLeftRight className="size-4" aria-hidden />
          Glisser pour parcourir les étapes
        </span>
        <div
          aria-hidden
          className="bg-primary-foreground/15 h-[3px] w-40 overflow-hidden rounded-full"
        >
          <div
            ref={barRef}
            className="bg-accent-warm h-full w-full origin-left scale-x-[0.08] rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
