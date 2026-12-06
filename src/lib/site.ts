/**
 * Coordonnées et réglages de l'entreprise.
 * ⚠️ Les valeurs marquées « À VALIDER » sont des exemples : remplacez-les par les vraies.
 */
export const site = {
  name: "Merat Home Services Center",
  shortName: "Merat",
  store: "Merat Store",
  tagline: "Réparation de téléphones, consoles et boutique Apple à Lomé",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.merat-services.com").replace(/\/$/, ""),
  city: "Lomé",
  region: "Maritime",
  country: "Togo",
  countryCode: "TG",
  // Adresse affichée (la fiche Google « MERAT » fait foi pour l'itinéraire)
  street: "Boutique MERAT",
  district: "Lomé",
  phone: "+228 97 66 87 60",
  phoneHref: "+22897668760",
  whatsapp: "22897668760",
  email: "contact@merat-services.com",
  geo: { lat: 6.2061952, lng: 1.1929402 },
  mapsUrl: "https://www.google.com/maps/place/MERAT/@6.2061954,1.1929482,17z/data=!4m6!3m5!1s0x10215981fc4682b9:0x4002a66d9c91b0ac!8m2!3d6.2061952!4d1.1929402!16s%2Fg%2F11fqcvxmv_?hl=fr",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=6.2061952,1.1929402",
  mapEmbed: "https://www.google.com/maps?q=6.2061952,1.1929402&z=17&hl=fr&output=embed",
  hours: [
    { days: "Lundi – Vendredi", time: "08:00 – 19:00", schema: "Mo-Fr 08:00-19:00" },
    { days: "Samedi", time: "09:00 – 18:00", schema: "Sa 09:00-18:00" },
    { days: "Dimanche", time: "Fermé", schema: "" },
  ],
  socials: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/",
  },
  // Livraison des commandes dans Lomé (FCFA) — À VALIDER
  deliveryFee: 2000,
  // Déplacement d'un technicien à domicile (FCFA) — À VALIDER
  homeVisitFee: 3000,
} as const;

export const nav = [
  { href: "/boutique", label: "Boutique", hint: "Apple, Samsung, consoles", n: "01" },
  { href: "/reparation", label: "Réparation", hint: "Diagnostic offert", n: "02" },
  { href: "/gaming", label: "Gaming", hint: "PS2 à PS5, Xbox, Switch", n: "03" },
  { href: "/#contact", label: "Contact", hint: "Boutique à Lomé", n: "04" },
] as const;

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
