/**
 * Catalogue Merat Store.
 * ⚠️ Prix indicatifs (FCFA) à mettre à jour avec les vrais tarifs et stocks.
 * Pour afficher une vraie photo : déposez-la dans /public/produits et renseignez `image`.
 */
import { appleOthers, iphones } from "./apple";

export type ArtKind =
  | "phone"
  | "phone-flip"
  | "tablet"
  | "laptop"
  | "watch"
  | "earbuds"
  | "console-tower"
  | "console-box"
  | "console-slim"
  | "handheld"
  | "controller"
  | "charger"
  | "case";

export type Family = "apple" | "samsung" | "gaming" | "accessoires";

export type Product = {
  slug: string;
  name: string;
  brand: string;
  family: Family;
  category: string;
  condition: "Neuf" | "Reconditionné" | "Occasion";
  price: number;
  oldPrice?: number;
  variants?: { label: string; price: number }[];
  art: ArtKind;
  tint: string;
  image?: string;
  /** "cover" : visuel avec fond (Apple) · "contain" : produit détouré (défaut) */
  imageFit?: "cover" | "contain";
  /** Visuels supplémentaires affichés sur la fiche produit */
  gallery?: string[];
  description: string;
  features: string[];
  featured?: boolean;
  badge?: string;
};

export const families: { id: Family | "tout"; label: string }[] = [
  { id: "tout", label: "Tout" },
  { id: "apple", label: "Apple" },
  { id: "samsung", label: "Samsung" },
  { id: "gaming", label: "Consoles & jeux" },
  { id: "accessoires", label: "Accessoires" },
];

export const products: Product[] = [
  // ——— Apple ——— (voir src/lib/apple.ts)
  ...iphones,
  ...appleOthers,
  // ——— Samsung ——— (visuels : samsung.com/fr · prix indicatifs convertis depuis les tarifs samsung.fr)
  {
    slug: "galaxy-s26-ultra",
    name: "Galaxy S26 Ultra",
    brand: "Samsung",
    family: "samsung",
    category: "Galaxy S",
    condition: "Neuf",
    price: 1030000,
    art: "phone",
    tint: "#4B3F72",
    image: "/produits/galaxy-s26-ultra.webp",
    imageFit: "contain",
    description: "Le Galaxy le plus complet : grand écran, S Pen intégré et le système photo le plus polyvalent de Samsung.",
    features: ["S Pen intégré", "Capteur 200 Mpx", "Galaxy AI", "Écran 120 Hz"],
    featured: true,
    badge: "Nouveau",
  },
  {
    slug: "galaxy-s26",
    name: "Galaxy S26",
    brand: "Samsung",
    family: "samsung",
    category: "Galaxy S",
    condition: "Neuf",
    price: 655000,
    art: "phone",
    tint: "#4B3F72",
    image: "/produits/galaxy-s26.webp",
    imageFit: "contain",
    description: "Le format compact de la gamme S : écran Dynamic AMOLED, Galaxy AI et finitions premium. Existe aussi en S26+.",
    features: ["Dynamic AMOLED 120 Hz", "Galaxy AI", "Triple caméra", "Charge rapide"],
  },
  {
    slug: "galaxy-s26-fe",
    name: "Galaxy S26 FE",
    brand: "Samsung",
    family: "samsung",
    category: "Galaxy S",
    condition: "Neuf",
    price: 525000,
    art: "phone",
    tint: "#CFE8DA",
    image: "/produits/galaxy-s26-fe.webp",
    imageFit: "contain",
    description: "L'essentiel de la gamme S à un prix plus doux, avec Galaxy AI et un appareil photo polyvalent.",
    features: ["Écran 120 Hz", "Galaxy AI", "Triple caméra", "Batterie longue durée"],
  },
  {
    slug: "galaxy-z-fold8",
    name: "Galaxy Z Fold8",
    brand: "Samsung",
    family: "samsung",
    category: "Galaxy Z",
    condition: "Neuf",
    price: 1310000,
    art: "tablet",
    tint: "#CFC6E0",
    image: "/produits/galaxy-z-fold8.webp",
    imageFit: "contain",
    description: "Un smartphone qui se déplie en tablette : idéal pour travailler, lire et regarder en grand.",
    features: ["Écran pliable", "Multitâche", "Galaxy AI", "S Pen compatible"],
    featured: true,
  },
  {
    slug: "galaxy-z-flip8",
    name: "Galaxy Z Flip8",
    brand: "Samsung",
    family: "samsung",
    category: "Galaxy Z",
    condition: "Neuf",
    price: 850000,
    art: "phone-flip",
    tint: "#F2C6D6",
    image: "/produits/galaxy-z-flip8.webp",
    imageFit: "contain",
    description: "Le pliable compact qui tient dans la paume, avec grand écran externe pour tout faire sans l'ouvrir.",
    features: ["Écran pliable", "Écran externe", "Galaxy AI", "Format compact"],
  },
  {
    slug: "galaxy-a57",
    name: "Galaxy A57 5G",
    brand: "Samsung",
    family: "samsung",
    category: "Galaxy A",
    condition: "Neuf",
    price: 380000,
    art: "phone",
    tint: "#1E2433",
    image: "/produits/galaxy-a57.webp",
    imageFit: "contain",
    description: "Le milieu de gamme qui fait tout bien : écran AMOLED, 5G et de longues années de mises à jour.",
    features: ["AMOLED 120 Hz", "5G", "128 Go", "Batterie 5 000 mAh"],
  },
  {
    slug: "galaxy-a17",
    name: "Galaxy A17 5G",
    brand: "Samsung",
    family: "samsung",
    category: "Galaxy A",
    condition: "Neuf",
    price: 195000,
    art: "phone",
    tint: "#22365E",
    image: "/produits/galaxy-a17.webp",
    imageFit: "contain",
    description: "Un smartphone 5G fiable et abordable, avec grand écran et bonne autonomie.",
    features: ["Grand écran", "5G", "128 Go", "Batterie 5 000 mAh"],
  },
  // ——— Gaming ———
  {
    slug: "playstation-5-pro",
    name: "PlayStation 5 Pro",
    brand: "Sony",
    family: "gaming",
    category: "PlayStation",
    condition: "Neuf",
    price: 545000,
    art: "console-tower",
    tint: "#F1F0ED",
    image: "/produits/ps5-pro.webp",
    imageFit: "contain",
    description: "La PS5 la plus puissante : graphismes améliorés, ray tracing avancé et 2 To de stockage. Livrée scellée.",
    features: ["SSD 2 To", "PS5 Pro Enhanced", "Ray tracing avancé", "Wi‑Fi 7"],
    featured: true,
    badge: "Nouveau",
  },
  {
    slug: "playstation-5-slim",
    name: "PlayStation 5 Slim",
    brand: "Sony",
    family: "gaming",
    category: "PlayStation",
    condition: "Neuf",
    price: 395000,
    variants: [
      { label: "Édition Standard", price: 395000 },
      { label: "Édition Digitale", price: 345000 },
    ],
    art: "console-tower",
    tint: "#F1F0ED",
    image: "/produits/ps5-slim.webp",
    imageFit: "contain",
    description: "Chargements quasi instantanés, manette DualSense et 1 To de stockage.",
    features: ["SSD 1 To", "4K jusqu'à 120 i/s", "Manette DualSense", "Ray tracing"],
    featured: true,
  },
  {
    slug: "playstation-4-pro-reconditionnee",
    name: "PlayStation 4 Pro",
    brand: "Sony",
    family: "gaming",
    category: "PlayStation",
    condition: "Reconditionné",
    price: 175000,
    art: "console-box",
    tint: "#1E1F22",
    image: "/produits/ps4-pro.webp",
    imageFit: "contain",
    description:
      "Nettoyée, pâte thermique refaite et ventilateur contrôlé dans notre atelier. Livrée avec une manette. Garantie 3 mois.",
    features: ["1 To", "Pâte thermique neuve", "Manette incluse", "Garantie 3 mois"],
  },
  {
    slug: "playstation-3-slim-occasion",
    name: "PlayStation 3 Slim",
    brand: "Sony",
    family: "gaming",
    category: "PlayStation",
    condition: "Occasion",
    price: 75000,
    art: "console-slim",
    tint: "#202124",
    image: "/produits/ps3-slim.webp",
    imageFit: "contain",
    description: "Révisée en atelier, lecteur Blu‑ray testé. Parfaite pour retrouver le catalogue PS3.",
    features: ["320 Go", "Lecteur testé", "Manette incluse", "Garantie 1 mois"],
  },
  {
    slug: "playstation-2-slim-occasion",
    name: "PlayStation 2 Slim",
    brand: "Sony",
    family: "gaming",
    category: "PlayStation",
    condition: "Occasion",
    price: 45000,
    art: "console-slim",
    tint: "#26272B",
    image: "/produits/ps2-slim.webp",
    imageFit: "contain",
    description: "La console culte, révisée, lentille du lecteur nettoyée. Avec manette et carte mémoire.",
    features: ["Lecteur révisé", "Manette incluse", "Carte mémoire 8 Mo", "Garantie 1 mois"],
  },
  {
    slug: "xbox-series-x",
    name: "Xbox Series X",
    brand: "Microsoft",
    family: "gaming",
    category: "Xbox",
    condition: "Neuf",
    price: 435000,
    art: "console-box",
    tint: "#17181A",
    image: "/produits/xbox-series-x.webp",
    imageFit: "contain",
    description: "La Xbox la plus puissante : 4K native, 1 To SSD et rétrocompatibilité étendue.",
    features: ["SSD 1 To", "4K jusqu'à 120 i/s", "Lecteur Blu‑ray 4K", "Rétrocompatible"],
  },
  {
    slug: "xbox-series-s",
    name: "Xbox Series S",
    brand: "Microsoft",
    family: "gaming",
    category: "Xbox",
    condition: "Neuf",
    price: 235000,
    art: "console-slim",
    tint: "#EDEDEB",
    image: "/produits/xbox-series-s.webp",
    imageFit: "contain",
    description: "Compacte et tout‑numérique, la porte d'entrée idéale vers le Game Pass.",
    features: ["SSD 512 Go", "1440p jusqu'à 120 i/s", "Tout‑numérique", "Compacte"],
  },
  {
    slug: "nintendo-switch-2",
    name: "Nintendo Switch 2",
    brand: "Nintendo",
    family: "gaming",
    category: "Nintendo",
    condition: "Neuf",
    price: 345000,
    art: "handheld",
    tint: "#2A2B2F",
    image: "/produits/nintendo-switch-2.webp",
    imageFit: "contain",
    description: "Écran plus grand, Joy‑Con magnétiques et jeux en 4K sur la télé.",
    features: ["Écran 7,9″ 120 Hz", "4K sur TV", "256 Go", "Joy‑Con 2"],
  },
  {
    slug: "manette-dualsense",
    name: "Manette DualSense",
    brand: "Sony",
    family: "gaming",
    category: "Manettes",
    condition: "Neuf",
    price: 55000,
    art: "controller",
    tint: "#F1F0ED",
    image: "/produits/manette-dualsense.webp",
    imageFit: "contain",
    description: "Retour haptique et gâchettes adaptatives pour PS5.",
    features: ["Retour haptique", "Gâchettes adaptatives", "USB‑C", "Micro intégré"],
  },
  {
    slug: "manette-xbox-sans-fil",
    name: "Manette Xbox sans fil",
    brand: "Microsoft",
    family: "gaming",
    category: "Manettes",
    condition: "Neuf",
    price: 45000,
    art: "controller",
    tint: "#1B1C1E",
    image: "/produits/manette-xbox.webp",
    imageFit: "contain",
    description: "Compatible Xbox Series, Xbox One, PC et mobile.",
    features: ["Bluetooth", "Bouton Partager", "Prise jack 3,5 mm", "Piles ou batterie"],
  },
  // ——— Accessoires ———
  {
    slug: "chargeur-apple-20w-usb-c",
    name: "Chargeur Apple 20 W USB‑C",
    brand: "Apple",
    family: "accessoires",
    category: "Charge",
    condition: "Neuf",
    price: 18000,
    art: "charger",
    tint: "#F4F3F0",
    description: "Adaptateur d'origine Apple pour la charge rapide de l'iPhone et de l'iPad.",
    features: ["Charge rapide", "USB‑C", "Produit d'origine", "Compact"],
  },
  {
    slug: "coque-magsafe-iphone",
    name: "Coque MagSafe transparente",
    brand: "Apple",
    family: "accessoires",
    category: "Protection",
    condition: "Neuf",
    price: 25000,
    art: "case",
    tint: "#DCE3EA",
    image: "/produits/accessoires-iphone.webp",
    imageFit: "cover",
    description: "Protection fine compatible MagSafe, ne jaunit pas. Pour iPhone 15, 16 et 17.",
    features: ["Compatible MagSafe", "Anti‑jaunissement", "Fine", "Pose offerte"],
  },
  {
    slug: "verre-trempe-pose-offerte",
    name: "Verre trempé + pose",
    brand: "Merat",
    family: "accessoires",
    category: "Protection",
    condition: "Neuf",
    price: 7000,
    art: "phone",
    tint: "#BFC6CC",
    description: "Verre trempé 9H posé en boutique, sans bulle. Pour iPhone et Samsung.",
    features: ["Dureté 9H", "Pose offerte", "Bords arrondis", "Anti‑traces"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const minPrice = (p: Product) => Math.min(p.price, ...(p.variants?.map((v) => v.price) ?? []));
