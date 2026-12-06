import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { GamingBlock } from "@/components/home/GamingBlock";
import { ProductCard } from "@/components/shop/ProductCard";
import { SplitText } from "@/components/reactbits/SplitText";
import { Icon } from "@/components/ui/Icon";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Gaming à Lomé · Réparation PS2, PS3, PS4, PS5, Xbox & consoles",
  description:
    "Réparation de consoles à Lomé : port HDMI, surchauffe, lecteur, manettes, carte mère. PlayStation 2 à 5, Xbox 360 à Series, Nintendo Switch. Vente de consoles neuves et reconditionnées.",
  alternates: { canonical: "/gaming" },
  openGraph: { url: "/gaming", title: "Gaming · Merat Home Services Lomé" },
};

export default function GamingPage() {
  const gaming = products.filter((p) => p.family === "gaming");
  return (
    <>
      <PageHero
        eyebrow="Gaming"
        title="Consoles réparées, consoles vendues"
        intro="PlayStation, Xbox et Nintendo : on remet vos consoles en forme et on vous équipe pour jouer, seul ou en ligne."
        crumbs={[{ name: "Gaming", path: "/gaming" }]}
      />
      <GamingBlock showProducts={false} />
      <section className="container-x" aria-labelledby="consoles-title">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitText
            as="h2"
            text="Consoles & manettes en boutique"
            splitType="words"
            className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] tracking-[-0.035em]"
          />
          <Link href="/boutique?famille=gaming" className="btn btn-line self-start md:self-auto">
            Tout le rayon gaming <Icon name="right" size={17} />
          </Link>
        </div>
        <span id="consoles-title" className="sr-only">Consoles et manettes en vente</span>
        <div className="mt-10 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {gaming.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
