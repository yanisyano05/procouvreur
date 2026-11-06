"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import ContactSolutionForm from "@/components/ui/contact-4";
import { submitQuote } from "@/app/actions/quote";
import { SITE, SERVICE_OPTIONS } from "@/lib/site-content";

export function ContactSection() {
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (data: {
    fullName: string;
    email: string;
    service: string;
    message: string;
  }) => {
    if (isPending) return;

    if (!data.fullName.trim() || !data.email.trim() || !data.service) {
      toast.error("Merci de renseigner votre nom, votre email et une prestation.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await submitQuote(data);
        if (result.success) {
          toast.success("Demande envoyée ! Nous vous recontactons rapidement.");
        } else {
          toast.error(result.error ?? "Une erreur est survenue.");
        }
      } catch {
        toast.error("Impossible d'envoyer la demande. Réessayez plus tard.");
      }
    });
  };

  return (
    <section id="contact" className="bg-muted/40 py-6">
      <ContactSolutionForm
        badge="Devis gratuit sous 24h"
        headline="Demandez votre"
        headlineAccent="devis gratuit"
        subheadline="Décrivez votre projet de toiture : nous vous recontactons rapidement avec une estimation personnalisée et sans engagement."
        contactInfo={{ email: SITE.email, phone: SITE.phoneDisplay }}
        serviceOptions={[...SERVICE_OPTIONS]}
        ctaLabel={isPending ? "Envoi en cours…" : "Demander un devis"}
        onSubmit={handleSubmit}
      />
    </section>
  );
}
