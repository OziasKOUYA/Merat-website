import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { Faq } from "@/components/home/Faq";
import { BookingForm } from "@/components/repair/BookingForm";
import { BlurText } from "@/components/reactbits/BlurText";
import { JsonLd, faqLd } from "@/lib/jsonld";
import { repairServices } from "@/lib/repairs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Réparation iPhone, Samsung, PS4 & PS5 à Lomé · Prise de rendez‑vous",
  description:
    "Réservez votre réparation à Lomé en 1 minute : écran, batterie, micro‑soudure, vitre arrière, désoxydation, consoles PlayStation et Xbox. Diagnostic offert, intervention en atelier ou à domicile.",
  alternates: { canonical: "/reparation" },
  openGraph: { url: "/reparation", title: "Réparer mon appareil · Merat Home Services Lomé" },
};

export default function ReparationPage() {
  const servicesLd = repairServices.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: s.title,
    description: s.text,
    provider: { "@id": `${site.url}/#business` },
    areaServed: { "@type": "City", name: site.city },
  }));
  return (
    <>
      <JsonLd data={[...servicesLd, faqLd()]} />
      <PageHero
        eyebrow="Atelier Merat"
        title="Réparation de téléphones, tablettes et consoles à Lomé"
        intro="Décrivez la panne, choisissez votre créneau : on vous rappelle pour confirmer. Diagnostic et devis toujours gratuits."
        crumbs={[{ name: "Réparation", path: "/reparation" }]}
      />

      <section id="reserver" className="container-x scroll-mt-28" aria-labelledby="booking-title">
        <BlurText
          as="h2"
          text="Réservez votre réparation en une minute."
          accent={[4, 5]}
          className="mb-10 max-w-2xl text-[clamp(1.8rem,3.4vw,2.7rem)] leading-[1.08] tracking-[-0.03em]"
        />
        <span id="booking-title" className="sr-only">Formulaire de réservation</span>
        <Suspense fallback={<div className="h-[40rem] rounded-[2rem] bg-card" />}>
          <BookingForm />
        </Suspense>
      </section>

      <Services />
      <Process />
      <Faq />
    </>
  );
}
