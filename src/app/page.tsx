import { Hero } from "@/components/home/Hero";
import { BrandsLoop } from "@/components/home/BrandsLoop";
import { Promise } from "@/components/home/Promise";
import { Atelier } from "@/components/home/Atelier";
import { Services } from "@/components/home/Services";
import { ShopPreview } from "@/components/home/ShopPreview";
import { GamingBlock } from "@/components/home/GamingBlock";
import { Process } from "@/components/home/Process";
import { Faq } from "@/components/home/Faq";
import { Visit } from "@/components/home/Visit";
import { JsonLd, faqLd } from "@/lib/jsonld";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqLd()} />
      <Hero />
      <BrandsLoop />
      <Promise />
      <Atelier />
      <Services />
      <ShopPreview />
      <GamingBlock />
      <Process />
      <Faq />
      <Visit />
    </>
  );
}
