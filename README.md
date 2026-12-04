# procouvreur

Page d'accueil d'un artisan couvreur, en une seule page. Projet d'entraînement : le site
existe pour travailler la mise en page et les animations, pas pour être mis en ligne tel quel.

> **Entreprise fictive.** « Toiture Pro Bordeaux », le téléphone, l'e-mail et les avis sont
> des valeurs de remplissage. Aucune donnée ne provient d'une entreprise réelle.

## Ce que contient la page

Onze sections, dans cet ordre, montées par `app/page.tsx` :

| Section | Rôle |
|---|---|
| `Hero` + `HeroQuoteForm` + `HeroStats` | Accroche, demande de devis en trois champs, chiffres clés |
| `Services` | Les prestations de couverture |
| `WhyUs` | Arguments de choix |
| `Guarantees` | Garanties et assurances |
| `Process` | Déroulé d'un chantier |
| `Pricing` | Tarifs indicatifs |
| `Testimonials2` | Avis clients |
| `ServiceArea` | Zone d'intervention |
| `FaqSection` | Questions fréquentes |
| `ContactSection` | Formulaire complet |
| `SiteFooter` | Pied de page |

Par-dessus, `FloatingNav` : une barre de navigation flottante en cartes, dont les entrées
sont des ancres vers ces sections.

## Changer le contenu

**Tout le texte d'identité vit dans `lib/site-content.ts`.** Nom, baseline, téléphone,
e-mail, adresse, horaires et entrées de navigation y sont regroupés dans un seul objet
`SITE`. Rebaptiser l'entreprise ne demande pas de toucher aux composants.

## Le formulaire de devis ne part nulle part

`app/actions/quote.ts` est une Server Action qui valide bien les données avec zod — nom,
e-mail, prestation, message borné à 2 000 caractères — puis **écrit simplement une ligne
dans la console du serveur**. Les deux formulaires, celui du héros et celui de la section
contact, passent par elle, donc une seule validation à brancher.

Avant toute mise en production : raccorder un envoi réel (Resend, Nodemailer) ou un
enregistrement en base à l'endroit signalé dans le fichier. En l'état, une demande de devis
est perdue.

## Stack

Next.js 16.4.5 (App Router) · React 19.3 · TypeScript · Tailwind CSS v4 ·
shadcn/ui (preset `base-nova`) sur Base UI · `motion` 14 pour les animations · zod · pnpm.

Alias d'import `@/*` à la racine du dépôt, pas de dossier `src/`.

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build
pnpm lint
```

## Arborescence

```
app/
├── actions/quote.ts    # Server Action du devis (validation zod, pas d'envoi)
├── layout.tsx          # metadata dérivée de SITE
└── page.tsx            # assemblage des sections
components/
├── sections/           # les onze sections de la page
├── layout/FloatingNav  # navigation flottante
├── providers/          # MotionProvider
├── interior/           # composants de registry tiers
└── ui/                 # shadcn/ui
lib/site-content.ts     # LA source du contenu
```

## Ce qui manque pour une vraie mise en ligne

- l'envoi des demandes de devis, aujourd'hui simulé ;
- les mentions légales, la politique de confidentialité et le bandeau cookies ;
- des photos de chantiers réelles à la place des visuels de démonstration ;
- les données structurées `LocalBusiness` et un `sitemap.xml`, qui comptent pour un artisan
  cherché localement.

Dépôt privé, branche par défaut `master`.
