import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, minPrice, products } from "@/lib/products";
import { fcfa } from "@/lib/format";
import { site } from "@/lib/site";
import { JsonLd, breadcrumbLd, productLd } from "@/lib/jsonld";
import { ProductGallery } from "@/components/shop/ProductGallery";
import { AddToCart } from "@/components/shop/AddToCart";
import { ProductCard } from "@/components/shop/ProductCard";
import { Icon } from "@/components/ui/Icon";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const etat = p.condition === "Neuf" ? "neuf" : p.condition.toLowerCase();
  return {
    title: `${p.name} ${etat} à Lomé · dès ${fcfa(minPrice(p))}`,
    description: `${p.name} ${etat} chez Merat Store à Lomé. ${p.description}`.slice(0, 158),
    alternates: { canonical: `/boutique/${p.slug}` },
    openGraph: { url: `/boutique/${p.slug}`, title: `${p.name} · Merat Store Lomé`, description: p.description, ...(p.image ? { images: [p.image] } : {}) },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const related = [
    ...products.filter((x) => x.category === p.category && x.slug !== p.slug),
    ...products.filter((x) => x.family === p.family && x.category !== p.category),
  ].slice(0, 4);
  const crumbs = [
    { name: "Accueil", path: "/" },
    { name: "Boutique", path: "/boutique" },
    { name: p.name, path: `/boutique/${p.slug}` },
  ];

  return (
    <>
      <JsonLd data={[productLd(p), breadcrumbLd(crumbs)]} />
      <section className="container-x pt-28 sm:pt-36">
        <nav aria-label="Fil d'Ariane" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <Icon name="right" size={13} className="text-faint" />}
                {i < crumbs.length - 1 ? (
                  <Link href={c.path} className="hover:text-ink">{c.name}</Link>
                ) : (
                  <span className="text-ink" aria-current="page">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <ProductGallery product={p} />

          <div className="pb-6">
            <p className="text-sm uppercase tracking-[0.14em] text-faint">
              {p.brand} · {p.category}
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02] tracking-[-0.04em]">{p.name}</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{p.description}</p>

            <ul className="mt-8 grid grid-cols-2 gap-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 rounded-2xl border border-line/80 bg-card px-4 py-3 text-sm">
                  <Icon name="tick" size={16} className="shrink-0 text-brand" /> {f}
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-line pt-8">
              <AddToCart product={p} />
            </div>

            <ul className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-3">
              {[
                { icon: "shield", t: p.condition === "Neuf" ? "Garantie constructeur" : "Garantie Merat", d: p.condition === "Neuf" ? "Produit scellé" : "Testé en atelier" },
                { icon: "truck", t: "Retrait ou livraison", d: `Livraison dans ${site.city} : ${fcfa(site.deliveryFee)}` },
                { icon: "wrench", t: "SAV sur place", d: "Notre atelier est à côté" },
              ].map((x) => (
                <li key={x.t} className="flex gap-3">
                  <Icon name={x.icon} size={20} className="mt-0.5 shrink-0 text-ink" />
                  <span className="text-sm leading-snug">
                    <span className="block">{x.t}</span>
                    <span className="text-muted">{x.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x py-24" aria-labelledby="related-title">
          <h2 id="related-title" className="text-3xl tracking-tight">Vous aimerez aussi</h2>
          <div className="rail mt-8 grid gap-3 [--rail-w:62%] sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
