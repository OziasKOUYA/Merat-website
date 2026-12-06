import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/site/PageHero";
import { Catalog } from "@/components/shop/Catalog";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
import { JsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Boutique · iPhone, Samsung, PlayStation & Xbox à Lomé",
  description:
    "Merat Store à Lomé : tous les iPhone de l'iPhone 8 à l'iPhone Duo, neufs, reconditionnés ou d'occasion, iPad, MacBook, iMac, Apple Watch, AirPods, Samsung Galaxy, PS5, Xbox et accessoires. Retrait ou livraison.",
  alternates: { canonical: "/boutique" },
  openGraph: { url: "/boutique", title: "Merat Store · Apple, Samsung & consoles à Lomé" },
};

export default function BoutiquePage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Catalogue Merat Store",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${site.url}/boutique/${p.slug}`,
      name: p.name,
    })),
  };
  return (
    <>
      <JsonLd data={itemList} />
      <PageHero
        eyebrow="Merat Store"
        title="Apple, Samsung et consoles, choisis pour vous."
        intro="Neufs scellés ou reconditionnés dans notre atelier. Commandez en ligne : on vous rappelle pour confirmer, vous payez au retrait ou à la livraison."
        crumbs={[{ name: "Boutique", path: "/boutique" }]}
      />
      <section className="container-x mb-10" aria-label="Nouveauté">
        <Link
          href="/boutique/iphone-duo"
          className="group relative block overflow-hidden rounded-[2rem] border border-line/80 bg-[#f5f5f7]"
        >
          <div className="relative aspect-[16/10] sm:aspect-[2.06/1] lg:aspect-[2.7/1]">
            <Image
              src="/photos/iphone-duo-hero.webp"
              alt="iPhone Duo, le premier iPhone pliable"
              fill
              priority
              sizes="(max-width: 1320px) 94vw, 1240px"
              className="object-cover object-[70%_center] transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
            />
          </div>
          <div className="absolute inset-y-0 left-0 flex max-w-md flex-col justify-end p-6 sm:justify-center sm:p-12">
            <span className="w-fit rounded-full bg-brand px-3 py-1 text-xs text-white">Nouveau</span>
            <p className="mt-4 text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.035em] text-ink">iPhone Duo</p>
            <p className="mt-2 hidden text-muted sm:block">Le premier iPhone pliable. Disponible sur commande chez Merat Store.</p>
            <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-paper">
              Découvrir <Icon name="right" size={16} />
            </span>
          </div>
        </Link>
      </section>
      <Suspense fallback={<div className="container-x h-96" />}>
        <Catalog />
      </Suspense>
    </>
  );
}
