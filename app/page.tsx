import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { Guarantees } from "@/components/sections/Guarantees";
import { Process } from "@/components/sections/Process";
import { Pricing } from "@/components/sections/Pricing";
import Testimonials2 from "@/components/ui/testimonials-2";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <WhyUs />
      <Guarantees />
      <Process />
      <Pricing />
      <Testimonials2 />
      <ServiceArea />
      <FaqSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
