# procouvreur

> Généré par project-init. Compléter avec les spécificités du projet.
> **Limite : 200 lignes.** Aller à l'essentiel — les détails sont dans `.claude/notes/`.

---

## Stack
| Couche | Technologies |
|--------|-------------|
| Frontend | Next.js 14+ (App Router), TypeScript, Tailwind CSS, shadcn/ui |
| Backend | — |
| ORM | — |
| Auth | JWT (access + refresh tokens) |

---

## Architecture
```
app/ assets/ components/ lib/ public/ 
```

---

## Fonctionnalités clés
> Voir `.claude/notes/_features.md` pour le détail de chaque feature.



---

## Conventions
- Package manager : **pnpm**
- Composants : shadcn/ui → Magic UI → custom (dans cet ordre)
- Server Components par défaut, `"use client"` uniquement si nécessaire
- Max 300 lignes par fichier

---

## À compléter
- [ ] Design tokens / palette couleurs
- [ ] Variables d'environnement nécessaires
- [ ] URLs de déploiement
- [ ] Spécificités métier importantes
