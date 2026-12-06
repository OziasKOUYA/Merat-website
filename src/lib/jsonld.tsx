import { site } from "./site";
import { faq, repairServices } from "./repairs";
import { minPrice, type Product } from "./products";

const abs = (p: string) => `${site.url}${p}`;

export const localBusinessLd = () => ({
  "@context": "https://schema.org",
  "@type": ["ElectronicsStore", "LocalBusiness"],
  "@id": abs("/#business"),
  name: site.name,
  alternateName: [site.store, "Merat Home Services", "Merat"],
  description:
    "Atelier de réparation de smartphones, tablettes, ordinateurs et consoles à Lomé (micro‑soudure, écran, batterie, coque) et boutique Apple, Samsung et gaming.",
  url: site.url,
  logo: abs("/icon.png"),
  image: abs("/opengraph-image.jpg"),
  telephone: site.phone,
  email: site.email,
  priceRange: "FCFA",
  currenciesAccepted: "XOF",
  paymentAccepted: "Espèces, Mobile Money",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.countryCode,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.mapsUrl,
  areaServed: { "@type": "City", name: site.city },
  openingHours: site.hours.filter((h) => h.schema).map((h) => h.schema),
  sameAs: Object.values(site.socials),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Réparations",
    itemListElement: repairServices.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.text, areaServed: site.city },
    })),
  },
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#website"),
  url: site.url,
  name: site.name,
  inLanguage: "fr",
  publisher: { "@id": abs("/#business") },
});

export const faqLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

const conditionUrl = {
  Neuf: "https://schema.org/NewCondition",
  Reconditionné: "https://schema.org/RefurbishedCondition",
  Occasion: "https://schema.org/UsedCondition",
} as const;

export const productLd = (p: Product) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: p.name,
  brand: { "@type": "Brand", name: p.brand },
  category: p.category,
  description: p.description,
  sku: p.slug,
  url: abs(`/boutique/${p.slug}`),
  ...(p.image ? { image: abs(p.image) } : { image: abs("/opengraph-image.jpg") }),
  offers: {
    "@type": "Offer",
    url: abs(`/boutique/${p.slug}`),
    priceCurrency: "XOF",
    price: minPrice(p),
    itemCondition: conditionUrl[p.condition],
    availability: "https://schema.org/InStock",
    seller: { "@id": abs("/#business") },
  },
});

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
