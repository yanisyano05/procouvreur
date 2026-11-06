"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { submitQuote } from "@/app/actions/quote";
import { SERVICE_OPTIONS } from "@/lib/site-content";

const EMPTY = { fullName: "", email: "", service: "" };

/**
 * Formulaire court posé dans le hero, à la place du visuel. Il ne demande que
 * le strict nécessaire — le formulaire complet reste en bas de page. Il vise la
 * même Server Action `submitQuote`, donc une seule validation serveur.
 */
export function HeroQuoteForm() {
  const [form, setForm] = useState(EMPTY);
  const [isPending, startTransition] = useTransition();

  function handleChange(field: keyof typeof EMPTY, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isPending) return;

    if (!form.fullName.trim() || !form.email.trim() || !form.service) {
      toast.error("Merci de renseigner votre nom, votre email et une prestation.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await submitQuote({ ...form, message: "" });
        if (result.success) {
          toast.success("Demande envoyée ! Nous vous recontactons rapidement.");
          setForm(EMPTY);
        } else {
          toast.error(result.error ?? "Une erreur est survenue.");
        }
      } catch {
        toast.error("Impossible d'envoyer la demande. Réessayez plus tard.");
      }
    });
  }

  return (
    <div className="w-full rounded-[14px] bg-[#FFFFFF4A] p-3 shadow-2xl lg:p-4">
      <div className="bg-background rounded-[10px] border border-white/20 p-6 sm:p-7">
        <span className="bg-accent-warm/15 text-primary inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold">
          <ShieldCheck className="text-accent-warm-foreground size-4" aria-hidden />
          Devis gratuit sous 24h
        </span>

        <h2 className="text-primary mt-4 text-xl font-bold tracking-tight sm:text-2xl">
          Décrivez votre projet
        </h2>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Trois champs suffisent. Nous vous rappelons pour affiner le chiffrage.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="hero-fullName" className="text-primary text-sm">
              Nom complet
            </Label>
            <Input
              id="hero-fullName"
              name="fullName"
              autoComplete="name"
              placeholder="Jean Dupont"
              value={form.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              className="rounded-xl"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="hero-email" className="text-primary text-sm">
              Email
            </Label>
            <Input
              id="hero-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jean.dupont@email.fr"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="rounded-xl"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="hero-service" className="text-primary text-sm">
              Prestation souhaitée
            </Label>
            {/* `items` est requis par Base UI pour que SelectValue affiche le
                libellé : sans lui, le déclencheur montre la valeur brute. */}
            <Select
              items={[...SERVICE_OPTIONS]}
              value={form.service}
              onValueChange={(val) => handleChange("service", val ?? "")}
            >
              <SelectTrigger id="hero-service" className="rounded-xl">
                <SelectValue placeholder="Choisissez une prestation…" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {SERVICE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            disabled={isPending}
            className="bg-accent-warm text-accent-warm-foreground hover:bg-accent-warm/90 group mt-1 h-12 w-full rounded-xl text-[15px] font-semibold"
          >
            {isPending ? "Envoi en cours…" : "Demander mon devis"}
            {!isPending && (
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            )}
          </Button>

          <p className="text-muted-foreground text-center text-xs">
            Sans engagement. Réponse sous 24h ouvrées.
          </p>
        </form>
      </div>
    </div>
  );
}
