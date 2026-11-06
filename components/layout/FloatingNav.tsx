"use client";

import type { ComponentType, ReactNode } from "react";
import CardNavRaw from "@/components/CardNav";
import { NAV_ITEMS, SITE } from "@/lib/site-content";

type CardNavProps = {
  logo?: ReactNode;
  logoAlt?: string;
  logoHref?: string;
  items?: { label: string; description?: string; links: { label: string; href: string }[] }[];
  cta?: { label: string; href: string };
  theme?: "dark" | "light";
  surface?: "glass" | "solid";
  accentColor?: string;
  maxWidth?: number;
  ariaLabel?: string;
};

// CardNav est un composant tiers en .jsx (non typé) : on le caste pour n'exposer
// que les props qu'on utilise.
const CardNav = CardNavRaw as unknown as ComponentType<CardNavProps>;

export function FloatingNav() {
  return (
    <div className="fixed inset-x-0 top-4 z-50 px-4">
      <CardNav
        logo={
          <span className="text-[15px] font-semibold tracking-tight">
            {SITE.name}
          </span>
        }
        logoAlt={SITE.name}
        logoHref="#accueil"
        items={NAV_ITEMS}
        cta={{ label: "Devis gratuit", href: "#contact" }}
        theme="light"
        surface="glass"
        accentColor="#f59e0b"
        maxWidth={840}
        ariaLabel="Navigation principale"
      />
    </div>
  );
}
