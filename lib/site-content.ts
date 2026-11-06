// Contenu générique de démonstration — aucune donnée d'entreprise réelle.
// Remplacer par les vraies infos du client avant mise en production.

export const SITE = {
  name: "Toiture Pro Bordeaux",
  baseline: "Artisan couvreur à Bordeaux et en Gironde",
  phoneDisplay: "05 00 00 00 00",
  phoneHref: "tel:+33500000000",
  email: "contact@toiturepro-bordeaux.fr",
  emailHref: "mailto:contact@toiturepro-bordeaux.fr",
  address: "Bordeaux Métropole — Gironde (33)",
  hours: "Lun – Ven : 8h – 19h · Sam : 9h – 17h",
} as const;

// Items de la navbar flottante (CardNav) — regroupés en cartes, liens = ancres.
export const NAV_ITEMS = [
  {
    label: "Prestations",
    description: "Tous nos travaux de couverture.",
    links: [
      { label: "Nos services", href: "#services" },
      { label: "Tarifs indicatifs", href: "#tarifs" },
      { label: "Nos garanties", href: "#garanties" },
    ],
  },
  {
    label: "L'entreprise",
    description: "Notre méthode et notre zone.",
    links: [
      { label: "Pourquoi nous", href: "#pourquoi" },
      { label: "Déroulement chantier", href: "#process" },
      { label: "Zone d'intervention", href: "#zone" },
    ],
  },
  {
    label: "Confiance",
    description: "Ce que disent nos clients.",
    links: [
      { label: "Avis clients", href: "#avis" },
      { label: "Questions fréquentes", href: "#faq" },
    ],
  },
];

export const STATS = [
  { value: "10+", label: "ans d'expérience" },
  { value: "500+", label: "chantiers réalisés" },
  { value: "5/5", label: "avis clients" },
  { value: "RGE", label: "Qualibat certifié" },
] as const;

export const WHY_POINTS = [
  {
    icon: "MapPin",
    title: "Expertise locale",
    text: "Tuiles canal, ardoises, zinc et bâti girondin : chaque toiture bénéficie d'un diagnostic adapté.",
  },
  {
    icon: "Zap",
    title: "Réactivité",
    text: "Intervention rapide pour les urgences : fuite, tempête, réparation de couverture.",
  },
  {
    icon: "Users",
    title: "Équipe dédiée",
    text: "Des couvreurs et charpentiers de métier, sans sous-traitance externalisée.",
  },
  {
    icon: "FileCheck2",
    title: "Démarches comprises",
    text: "Déclarations préalables en mairie et contraintes d'urbanisme gérées pour vous.",
  },
  {
    icon: "BadgeCheck",
    title: "RGE Qualibat",
    text: "Certification ouvrant droit aux aides à la rénovation énergétique sous conditions.",
  },
] as const;

export const GUARANTEES = [
  { icon: "ShieldCheck", title: "RGE Qualibat", text: "Certification reconnue garant de l'environnement." },
  { icon: "FileCheck2", title: "Garantie décennale", text: "Tous nos chantiers couverts 10 ans." },
  { icon: "Umbrella", title: "RC Pro", text: "Responsabilité civile professionnelle." },
  { icon: "Award", title: "Matériaux certifiés", text: "Fournisseurs reconnus et matériaux tracés." },
] as const;

export const SERVICES = [
  {
    icon: "Home",
    title: "Rénovation de toiture",
    text: "Réfection complète, remplacement de tuiles et remise en étanchéité.",
  },
  {
    icon: "Sparkles",
    title: "Nettoyage & démoussage",
    text: "Démoussage doux respectueux des tuiles et de l'étanchéité.",
  },
  {
    icon: "Droplets",
    title: "Traitement hydrofuge",
    text: "Protection longue durée contre l'humidité et les infiltrations.",
  },
  {
    icon: "Bug",
    title: "Traitement de charpente",
    text: "Diagnostic puis traitement insecticide et fongicide garanti.",
  },
  {
    icon: "PanelTop",
    title: "Pose de fenêtres de toit",
    text: "Installation et remplacement de fenêtres de toit, raccords et habillage.",
  },
  {
    icon: "Building2",
    title: "Ravalement de façade",
    text: "Nettoyage, réparation des fissures et finition dans les règles d'urbanisme.",
  },
] as const;

export const PROCESS = [
  { step: 1, icon: "Phone", title: "Premier contact", text: "Appel ou formulaire, nous vous recontactons rapidement." },
  { step: 2, icon: "Search", title: "Visite diagnostic", text: "Évaluation sur place de l'état de la toiture." },
  { step: 3, icon: "FileText", title: "Devis détaillé", text: "Chiffrage transparent, poste par poste, sans engagement." },
  { step: 4, icon: "CalendarDays", title: "Programmation", text: "Date fixée ensemble, démarches administratives si besoin." },
  { step: 5, icon: "Hammer", title: "Réalisation", text: "Délais respectés, chantier propre et coordonné au quotidien." },
  { step: 6, icon: "Handshake", title: "Réception", text: "Visite finale et remise des garanties avec la facture." },
] as const;

export const PRICING = [
  {
    title: "Démoussage",
    price: "dès 7 €",
    unit: "/ m²",
    featured: false,
    text: "Retrait des mousses et application d'un anti-mousse. Toutes couvertures.",
  },
  {
    title: "Démoussage + hydrofuge",
    price: "dès 10 €",
    unit: "/ m²",
    featured: true,
    text: "Nettoyage complet puis protection hydrofuge longue durée.",
  },
  {
    title: "Rénovation de toiture",
    price: "sur devis",
    unit: "",
    featured: false,
    text: "Rénovation partielle ou complète selon l'état de la charpente et les matériaux.",
  },
] as const;

export const REVIEWS = [
  { text: "Chantier bien organisé, équipe professionnelle et à l'écoute. Toiture comme neuve.", name: "Julien M.", city: "Bordeaux", fallback: "JM" },
  { text: "Explications claires dès la première visite. Travail soigné et dans les délais.", name: "Sophie L.", city: "Mérignac", fallback: "SL" },
  { text: "Démoussage impeccable et conseils honnêtes. Je recommande sans hésiter.", name: "Karim B.", city: "Pessac", fallback: "KB" },
  { text: "Devis transparent, aucun frais caché. Résultat final vraiment propre.", name: "Céline R.", city: "Talence", fallback: "CR" },
  { text: "Réactifs après une fuite pendant une tempête. Réparation rapide et durable.", name: "Thomas D.", city: "Bègles", fallback: "TD" },
  { text: "Équipe ponctuelle et respectueuse des lieux. Chantier laissé nickel chaque soir.", name: "Nadia F.", city: "Le Bouscat", fallback: "NF" },
] as const;

// 24 communes = 3 rangées de 8 dans la grille animée de la section Zone d'intervention.
export const ZONES = [
  "Bordeaux", "Mérignac", "Pessac", "Talence", "Bègles", "Le Bouscat",
  "Cenon", "Lormont", "Floirac", "Bruges", "Villenave-d'Ornon", "Gradignan",
  "Eysines", "Saint-Médard-en-Jalles", "Bassens", "Ambarès-et-Lagrave",
  "Artigues-près-Bordeaux", "Léognan", "Libourne", "Langon",
  "Arcachon", "La Teste-de-Buch", "Gujan-Mestras", "Andernos-les-Bains",
] as const;

export const FAQ = [
  {
    question: "Combien coûte une rénovation de toiture ?",
    answer: "Le prix dépend de l'état de la charpente, des matériaux et de la surface. Nous établissons un devis gratuit et détaillé après un diagnostic sur place.",
  },
  {
    question: "Intervenez-vous dans toute la Gironde ?",
    answer: "Nous couvrons Bordeaux et l'ensemble de la métropole, ainsi qu'une large périphérie girondine. Contactez-nous pour vérifier votre commune.",
  },
  {
    question: "Quelles garanties proposez-vous ?",
    answer: "Nos chantiers sont couverts par la garantie décennale et nous sommes assurés en responsabilité civile professionnelle. Les traitements de charpente bénéficient d'une garantie dédiée.",
  },
  {
    question: "Êtes-vous certifiés RGE ?",
    answer: "Oui. Cette certification peut vous permettre de bénéficier d'aides à la rénovation énergétique, sous conditions d'éligibilité.",
  },
  {
    question: "Sous combien de temps ai-je un devis ?",
    answer: "Nous vous recontactons rapidement après votre demande, puis planifions une visite de diagnostic avant de vous envoyer un devis écrit.",
  },
  {
    question: "Quels matériaux utilisez-vous ?",
    answer: "Nous travaillons avec des fournisseurs reconnus et des matériaux certifiés, choisis selon votre type de couverture et vos contraintes.",
  },
] as const;

export const SERVICE_OPTIONS = [
  { value: "renovation", label: "Rénovation de toiture" },
  { value: "demoussage", label: "Nettoyage / démoussage" },
  { value: "hydrofuge", label: "Traitement hydrofuge" },
  { value: "charpente", label: "Traitement de charpente" },
  { value: "velux", label: "Fenêtre de toit" },
  { value: "ravalement", label: "Ravalement de façade" },
  { value: "autre", label: "Autre demande" },
] as const;
