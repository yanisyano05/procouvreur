"use server";

import { z } from "zod";

const QuoteSchema = z.object({
  fullName: z.string().trim().min(2, "Nom trop court").max(100),
  email: z.string().trim().toLowerCase().email("Email invalide").max(255),
  service: z.string().trim().min(1, "Choisissez une prestation").max(50),
  message: z.string().trim().max(2000).optional().default(""),
});

export type QuoteInput = z.input<typeof QuoteSchema>;
export type QuoteResult = { success: boolean; error?: string };

export async function submitQuote(data: QuoteInput): Promise<QuoteResult> {
  const parsed = QuoteSchema.safeParse(data);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? "Formulaire invalide";
    return { success: false, error: first };
  }

  // Démo : pas d'envoi réel. Brancher ici un email (Resend, Nodemailer…)
  // ou un enregistrement en base avant la mise en production.
  try {
    console.log("[DEVIS] Nouvelle demande", {
      service: parsed.data.service,
      at: new Date().toISOString(),
    });
    return { success: true };
  } catch {
    return { success: false, error: "Erreur serveur. Réessayez plus tard." };
  }
}
