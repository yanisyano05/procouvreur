import { Faq5 } from "@/components/ui/faq-5";
import { FAQ } from "@/lib/site-content";

const categories = [
  {
    title: "Questions fréquentes",
    description:
      "Les réponses aux questions que l'on nous pose le plus souvent. Une autre question ? Contactez-nous.",
    items: FAQ.map((f) => ({ question: f.question, answer: f.answer })),
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="bg-background">
      <Faq5 categories={categories} />
    </section>
  );
}
