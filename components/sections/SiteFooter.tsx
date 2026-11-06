import { Footer11 } from "@/components/ui/footer-11";
import { SITE } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <Footer11
      badgeText={SITE.baseline}
      heading="Un projet de toiture, une fuite à réparer ou une simple question ? Parlons-en."
      contactLabel="Écrivez-nous :"
      contactEmail={SITE.email}
      contactEmailHref={SITE.emailHref}
      navLinks={[
        { label: "Services", href: "#services" },
        { label: "Tarifs", href: "#tarifs" },
        { label: "Avis", href: "#avis" },
        { label: "Contact", href: "#contact" },
      ]}
      brandName={SITE.name}
    />
  );
}
