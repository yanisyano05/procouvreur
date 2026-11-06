import Bento2 from "@/components/watermelon/bento-02";
import { SectionHeading } from "./SectionHeading";

export function Guarantees() {
  return (
    <section id="garanties" className="bg-background px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        <SectionHeading
          eyebrow="Garanties"
          title="Des garanties solides"
          description="Travailler avec nous, c'est l'assurance d'un artisan certifié et assuré pour tous vos travaux."
        />

        <div className="mt-14 flex w-full justify-center">
          <Bento2 />
        </div>
      </div>
    </section>
  );
}
