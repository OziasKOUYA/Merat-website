import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { CartView } from "@/components/shop/CartView";

export const metadata: Metadata = {
  title: "Mon panier",
  description: "Finalisez votre commande Merat Store : retrait en boutique ou livraison à Lomé, paiement à la réception.",
  alternates: { canonical: "/panier" },
  robots: { index: false, follow: true },
};

export default function PanierPage() {
  return (
    <>
      <PageHero eyebrow="Merat Store" title="Mon panier" crumbs={[{ name: "Panier", path: "/panier" }]} />
      <div className="container-x">
        <CartView />
      </div>
    </>
  );
}
