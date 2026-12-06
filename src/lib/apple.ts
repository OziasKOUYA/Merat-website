import type { Product } from "./products";

/**
 * Catalogue Apple de Merat Store.
 * Visuels : apple.com (iphone/compare, ipad, mac, watch, airpods).
 * ⚠️ Prix indicatifs en FCFA, à remplacer par les vrais tarifs.
 */

type IphoneRow = {
  slug: string;
  name: string;
  condition: Product["condition"];
  storages: [string, number][];
  tint: string;
  features: string[];
  description?: string;
  scene?: boolean;
  featured?: boolean;
  badge?: string;
};

const iphoneRows: IphoneRow[] = [
  // ——— Gamme actuelle (neufs scellés) ———
  {
    slug: "iphone-duo", name: "iPhone Duo", condition: "Neuf", tint: "#E8E4DC", scene: true, featured: true, badge: "Nouveau",
    storages: [["256 Go", 1450000], ["512 Go", 1610000]],
    features: ["Écran pliable", "Écran externe", "Apple Intelligence", "USB‑C"],
    description: "Le premier iPhone pliable : un grand écran qui se déplie pour lire, regarder et travailler, puis se referme dans la poche.",
  },
  {
    slug: "iphone-18-pro-max", name: "iPhone 18 Pro Max", condition: "Neuf", tint: "#B8C9D6", badge: "Nouveau",
    storages: [["256 Go", 1025000], ["512 Go", 1185000], ["1 To", 1345000]],
    features: ["Grand écran ProMotion", "Système photo Pro", "Apple Intelligence", "USB‑C"],
    description: "Le plus grand des iPhone Pro, avec l'autonomie la plus longue de la gamme et le système photo Pro le plus avancé d'Apple.",
  },
  {
    slug: "iphone-18-pro", name: "iPhone 18 Pro", condition: "Neuf", tint: "#6B2E3A", scene: true, featured: true, badge: "Nouveau",
    storages: [["256 Go", 925000], ["512 Go", 1085000], ["1 To", 1245000]],
    features: ["Écran ProMotion", "Système photo Pro", "Apple Intelligence", "USB‑C"],
    description: "Le nouvel iPhone Pro : le système photo le plus avancé d'Apple, un écran ProMotion et une autonomie pensée pour la journée.",
  },
  {
    slug: "iphone-air", name: "iPhone Air", condition: "Neuf", tint: "#BFD6E8", scene: true, featured: true,
    storages: [["256 Go", 695000], ["512 Go", 845000]],
    features: ["Design ultra‑fin", "Écran ProMotion 6,5″", "Puce A19 Pro", "eSIM"],
    description: "L'iPhone le plus fin jamais conçu, avec un grand écran ProMotion et la puissance d'une puce Pro.",
  },
  {
    slug: "iphone-17-pro-max", name: "iPhone 17 Pro Max", condition: "Neuf", tint: "#2E4A7A",
    storages: [["256 Go", 895000], ["512 Go", 1045000], ["1 To", 1195000]],
    features: ["Écran 6,9″ ProMotion", "Puce A19 Pro", "Triple caméra 48 Mpx", "USB‑C"],
  },
  {
    slug: "iphone-17-pro", name: "iPhone 17 Pro", condition: "Neuf", tint: "#C9693A",
    storages: [["256 Go", 795000], ["512 Go", 945000], ["1 To", 1095000]],
    features: ["Écran 6,3″ ProMotion", "Puce A19 Pro", "Triple caméra 48 Mpx", "USB‑C"],
  },
  {
    slug: "iphone-17", name: "iPhone 17", condition: "Neuf", tint: "#C9B8E3", scene: true,
    storages: [["256 Go", 615000], ["512 Go", 745000]],
    features: ["Écran 6,3″ 120 Hz", "Puce A19", "Double caméra 48 Mpx", "256 Go minimum"],
    description: "L'iPhone de tous les jours, avec écran 120 Hz et 256 Go dès la première version.",
  },
  {
    slug: "iphone-17e", name: "iPhone 17e", condition: "Neuf", tint: "#F2C9CF", scene: true,
    storages: [["128 Go", 395000], ["256 Go", 465000]],
    features: ["Écran OLED 6,1″", "Apple Intelligence", "Caméra 48 Mpx", "USB‑C"],
    description: "L'iPhone essentiel : l'expérience iPhone et Apple Intelligence au prix le plus accessible de la gamme.",
  },
  {
    slug: "iphone-16", name: "iPhone 16", condition: "Neuf", tint: "#7C8DB5", scene: true, badge: "Prix en baisse",
    storages: [["128 Go", 495000], ["256 Go", 575000]],
    features: ["Écran 6,1″", "Puce A18", "Bouton Caméra", "USB‑C"],
    description: "Bouton Caméra, puce A18 et excellente autonomie, à un prix plus doux.",
  },
  // ——— Reconditionnés par l'atelier ———
  { slug: "iphone-16-pro-max", name: "iPhone 16 Pro Max", condition: "Reconditionné", tint: "#2B2B2D", storages: [["256 Go", 665000], ["512 Go", 765000]], features: ["Écran 6,9″ ProMotion", "Puce A18 Pro", "Téléobjectif 5x", "Bouton Caméra"] },
  { slug: "iphone-16-pro", name: "iPhone 16 Pro", condition: "Reconditionné", tint: "#C8B49A", featured: true, storages: [["128 Go", 565000], ["256 Go", 625000]], features: ["Écran 6,3″ ProMotion", "Puce A18 Pro", "Téléobjectif 5x", "Bouton Caméra"] },
  { slug: "iphone-16-plus", name: "iPhone 16 Plus", condition: "Reconditionné", tint: "#7FB5B0", storages: [["128 Go", 465000], ["256 Go", 525000]], features: ["Écran 6,7″", "Puce A18", "Bouton Caméra", "Grande autonomie"] },
  { slug: "iphone-16e", name: "iPhone 16e", condition: "Reconditionné", tint: "#1E1F22", storages: [["128 Go", 335000], ["256 Go", 385000]], features: ["Écran 6,1″", "Puce A18", "Caméra 48 Mpx", "Apple Intelligence"] },
  { slug: "iphone-15-pro-max", name: "iPhone 15 Pro Max", condition: "Reconditionné", tint: "#3B4A5C", storages: [["256 Go", 535000], ["512 Go", 615000]], features: ["Écran 6,7″ ProMotion", "Puce A17 Pro", "Téléobjectif 5x", "Titane"] },
  { slug: "iphone-15-pro", name: "iPhone 15 Pro", condition: "Reconditionné", tint: "#BDB6AA", storages: [["128 Go", 465000], ["256 Go", 525000]], features: ["Écran 6,1″ ProMotion", "Puce A17 Pro", "Caméra 48 Mpx", "Titane"] },
  { slug: "iphone-15-plus", name: "iPhone 15 Plus", condition: "Reconditionné", tint: "#CFE1CF", storages: [["128 Go", 395000], ["256 Go", 445000]], features: ["Écran 6,7″", "Puce A16", "Dynamic Island", "USB‑C"] },
  { slug: "iphone-15", name: "iPhone 15", condition: "Reconditionné", tint: "#E5C9C4", storages: [["128 Go", 355000], ["256 Go", 405000]], features: ["Écran 6,1″", "Puce A16", "Caméra 48 Mpx", "USB‑C"] },
  { slug: "iphone-14-pro-max", name: "iPhone 14 Pro Max", condition: "Reconditionné", tint: "#E3D3B5", storages: [["128 Go", 425000], ["256 Go", 475000]], features: ["Écran 6,7″ ProMotion", "Puce A16", "Caméra 48 Mpx", "Dynamic Island"] },
  { slug: "iphone-14-pro", name: "iPhone 14 Pro", condition: "Reconditionné", tint: "#4B3F5E", storages: [["128 Go", 375000], ["256 Go", 425000]], features: ["Écran 6,1″ ProMotion", "Puce A16", "Caméra 48 Mpx", "Dynamic Island"] },
  { slug: "iphone-14-plus", name: "iPhone 14 Plus", condition: "Reconditionné", tint: "#F3E29A", storages: [["128 Go", 305000], ["256 Go", 345000]], features: ["Écran 6,7″", "Puce A15", "Double caméra", "Grande autonomie"] },
  { slug: "iphone-14", name: "iPhone 14", condition: "Reconditionné", tint: "#C9B8DD", storages: [["128 Go", 275000], ["256 Go", 315000]], features: ["Écran 6,1″", "Puce A15", "Double caméra", "Appel d'urgence satellite"] },
  { slug: "iphone-se-3", name: "iPhone SE (3ᵉ gén.)", condition: "Reconditionné", tint: "#1E2230", storages: [["64 Go", 155000], ["128 Go", 180000]], features: ["Écran 4,7″", "Puce A15", "5G", "Touch ID"] },
  { slug: "iphone-13-pro-max", name: "iPhone 13 Pro Max", condition: "Reconditionné", tint: "#4E6B57", storages: [["128 Go", 325000], ["256 Go", 365000]], features: ["Écran 6,7″ ProMotion", "Puce A15", "Triple caméra", "Grande autonomie"] },
  { slug: "iphone-13-pro", name: "iPhone 13 Pro", condition: "Reconditionné", tint: "#9DB6D1", storages: [["128 Go", 285000], ["256 Go", 325000]], features: ["Écran 6,1″ ProMotion", "Puce A15", "Triple caméra", "Mode Cinématique"] },
  { slug: "iphone-13", name: "iPhone 13", condition: "Reconditionné", tint: "#1E2230", storages: [["128 Go", 230000], ["256 Go", 265000]], features: ["Écran 6,1″", "Puce A15", "Double caméra", "Face ID"] },
  { slug: "iphone-13-mini", name: "iPhone 13 mini", condition: "Reconditionné", tint: "#F2D3D7", storages: [["128 Go", 210000], ["256 Go", 240000]], features: ["Écran 5,4″", "Puce A15", "Double caméra", "Format compact"] },
  { slug: "iphone-12-pro-max", name: "iPhone 12 Pro Max", condition: "Reconditionné", tint: "#4A4A4C", storages: [["128 Go", 275000], ["256 Go", 305000]], features: ["Écran 6,7″", "Puce A14", "Triple caméra + LiDAR", "5G"] },
  { slug: "iphone-12-pro", name: "iPhone 12 Pro", condition: "Reconditionné", tint: "#2F4A5E", storages: [["128 Go", 245000], ["256 Go", 275000]], features: ["Écran 6,1″", "Puce A14", "Triple caméra + LiDAR", "5G"] },
  { slug: "iphone-12", name: "iPhone 12", condition: "Reconditionné", tint: "#1F4E79", storages: [["64 Go", 195000], ["128 Go", 215000]], features: ["Écran 6,1″ OLED", "Puce A14", "Double caméra", "5G"] },
  { slug: "iphone-12-mini", name: "iPhone 12 mini", condition: "Reconditionné", tint: "#CFE8D5", storages: [["64 Go", 170000], ["128 Go", 190000]], features: ["Écran 5,4″ OLED", "Puce A14", "Double caméra", "5G"] },
  { slug: "iphone-11-pro-max", name: "iPhone 11 Pro Max", condition: "Reconditionné", tint: "#E9D3B4", storages: [["64 Go", 205000], ["256 Go", 235000]], features: ["Écran 6,5″ OLED", "Puce A13", "Triple caméra", "Grande autonomie"] },
  { slug: "iphone-11-pro", name: "iPhone 11 Pro", condition: "Reconditionné", tint: "#4E5B4F", storages: [["64 Go", 185000], ["256 Go", 210000]], features: ["Écran 5,8″ OLED", "Puce A13", "Triple caméra", "Face ID"] },
  { slug: "iphone-11", name: "iPhone 11", condition: "Reconditionné", tint: "#D3C9E8", storages: [["64 Go", 150000], ["128 Go", 170000]], features: ["Écran 6,1″", "Puce A13", "Double caméra", "Face ID"] },
  // ——— Occasion, révisés en atelier ———
  { slug: "iphone-se-2", name: "iPhone SE (2ᵉ gén.)", condition: "Occasion", tint: "#B3262E", storages: [["64 Go", 95000], ["128 Go", 110000]], features: ["Écran 4,7″", "Puce A13", "Touch ID", "Format compact"] },
  { slug: "iphone-xs-max", name: "iPhone XS Max", condition: "Occasion", tint: "#3A3A3C", storages: [["64 Go", 135000], ["256 Go", 155000]], features: ["Écran 6,5″ OLED", "Puce A12", "Double caméra", "Face ID"] },
  { slug: "iphone-xs", name: "iPhone XS", condition: "Occasion", tint: "#E9D3B4", storages: [["64 Go", 115000], ["256 Go", 135000]], features: ["Écran 5,8″ OLED", "Puce A12", "Double caméra", "Face ID"] },
  { slug: "iphone-xr", name: "iPhone XR", condition: "Occasion", tint: "#F08A6E", storages: [["64 Go", 105000], ["128 Go", 120000]], features: ["Écran 6,1″", "Puce A12", "Caméra 12 Mpx", "Face ID"] },
  { slug: "iphone-x", name: "iPhone X", condition: "Occasion", tint: "#3A3A3C", storages: [["64 Go", 95000], ["256 Go", 115000]], features: ["Écran 5,8″ OLED", "Puce A11", "Double caméra", "Face ID"] },
  { slug: "iphone-8-plus", name: "iPhone 8 Plus", condition: "Occasion", tint: "#3A3A3C", storages: [["64 Go", 85000], ["256 Go", 100000]], features: ["Écran 5,5″", "Puce A11", "Double caméra", "Touch ID"] },
  { slug: "iphone-8", name: "iPhone 8", condition: "Occasion", tint: "#E9D3B4", storages: [["64 Go", 65000], ["256 Go", 80000]], features: ["Écran 4,7″", "Puce A11", "Charge sans fil", "Touch ID"] },
];

const conditionText: Record<Product["condition"], string> = {
  Neuf: "Neuf et scellé, garantie constructeur.",
  Reconditionné:
    "Reconditionné dans notre atelier : batterie contrôlée, écran, Face ID ou Touch ID et caméras testés en 30 points. Garanti 6 mois.",
  Occasion: "Occasion révisée en atelier : nettoyé, testé et prêt à l'emploi. Garanti 1 mois.",
};

export const iphones: Product[] = iphoneRows.map((r) => ({
  slug: r.slug,
  name: r.name,
  brand: "Apple",
  family: "apple",
  category: "iPhone",
  condition: r.condition,
  price: r.storages[0][1],
  variants: r.storages.map(([label, price]) => ({ label, price })),
  art: r.slug === "iphone-duo" ? "phone-flip" : "phone",
  tint: r.tint,
  image: `/produits/${r.slug}.webp`,
  imageFit: "contain",
  gallery: r.scene ? [`/produits/${r.slug}-scene.webp`] : undefined,
  description: `${r.description ?? `${r.name} ${r.condition === "Neuf" ? "neuf" : r.condition.toLowerCase()} chez Merat Store à Lomé.`} ${conditionText[r.condition]}`,
  features: r.features,
  featured: r.featured,
  badge: r.badge,
}));

const appleItem = (p: Omit<Product, "brand" | "family" | "condition"> & { condition?: Product["condition"] }): Product => ({
  brand: "Apple",
  family: "apple",
  condition: "Neuf",
  ...p,
});

export const appleOthers: Product[] = [
  // ——— iPad ———
  appleItem({
    slug: "ipad-pro", name: "iPad Pro", category: "iPad", price: 685000,
    variants: [{ label: "11″ · 256 Go", price: 685000 }, { label: "13″ · 256 Go", price: 885000 }],
    art: "tablet", tint: "#2B2B2D", image: "/produits/ipad-pro.webp", imageFit: "cover", featured: true,
    description: "L'expérience iPad ultime, avec les technologies les plus avancées d'Apple. Idéal pour la création, le montage et le dessin.",
    features: ["Écran Ultra Retina XDR", "Puce de la série M", "Apple Pencil Pro", "Magic Keyboard"],
  }),
  appleItem({
    slug: "ipad-air", name: "iPad Air", category: "iPad", price: 425000,
    variants: [{ label: "11″ · 128 Go", price: 425000 }, { label: "13″ · 128 Go", price: 545000 }],
    art: "tablet", tint: "#8A93A6", image: "/produits/ipad-air.webp", imageFit: "cover",
    description: "Des performances sérieuses dans un design fin et léger. Compatible Apple Pencil Pro et Magic Keyboard.",
    features: ["11″ ou 13″", "Puce de la série M", "Apple Pencil Pro", "Touch ID"],
  }),
  appleItem({
    slug: "ipad", name: "iPad", category: "iPad", price: 265000,
    variants: [{ label: "128 Go", price: 265000 }, { label: "256 Go", price: 335000 }],
    art: "tablet", tint: "#D8B4A0", image: "/produits/ipad.webp", imageFit: "cover",
    description: "La tablette Apple la plus accessible, colorée et polyvalente, pour l'école, la maison et le travail.",
    features: ["Écran Liquid Retina 11″", "Apple Intelligence", "Touch ID", "USB‑C"],
  }),
  appleItem({
    slug: "ipad-mini", name: "iPad mini", category: "iPad", price: 365000, badge: "Nouveau",
    variants: [{ label: "128 Go", price: 365000 }, { label: "256 Go", price: 435000 }],
    art: "tablet", tint: "#9DB0D6", image: "/produits/ipad-mini.webp", imageFit: "cover",
    description: "Toute la puissance de l'iPad dans un format qui tient d'une main.",
    features: ["Écran 8,3″", "Apple Intelligence", "Apple Pencil Pro", "Format compact"],
  }),
  // ——— Mac ———
  appleItem({
    slug: "macbook-neo", name: "MacBook Neo", category: "Mac", price: 445000,
    art: "laptop", tint: "#B9C3D0", image: "/produits/macbook-neo.webp", imageFit: "contain",
    description: "La magie du Mac à un prix surprenant. Léger, coloré et parfait pour les études.",
    features: ["Portable léger", "macOS", "Plusieurs coloris", "Autonomie toute la journée"],
  }),
  appleItem({
    slug: "macbook-air", name: "MacBook Air", category: "Mac", price: 745000, featured: true,
    variants: [{ label: "13″", price: 745000 }, { label: "15″", price: 875000 }],
    art: "laptop", tint: "#A9B4C2", image: "/produits/macbook-air.webp", imageFit: "contain",
    description: "Fin, rapide et puissant : le portable idéal pour tout faire, partout.",
    features: ["13″ ou 15″", "Puce Apple de la série M", "Silencieux, sans ventilateur", "Apple Intelligence"],
  }),
  appleItem({
    slug: "macbook-pro", name: "MacBook Pro 14″ et 16″", category: "Mac", price: 1095000,
    variants: [{ label: "14″", price: 1095000 }, { label: "16″", price: 1595000 }],
    art: "laptop", tint: "#2B2B2D", image: "/produits/macbook-pro.webp", imageFit: "contain",
    description: "Un portable puissant pour tous les profils pro : montage, développement, 3D, musique.",
    features: ["14″ ou 16″", "Écran Liquid Retina XDR", "Puce Apple Pro", "Longue autonomie"],
  }),
  appleItem({
    slug: "macbook-pro-nouveau", name: "Nouveau MacBook Pro", category: "Mac", price: 1450000, badge: "Nouveau",
    variants: [{ label: "14″", price: 1450000 }, { label: "16″", price: 1850000 }],
    art: "laptop", tint: "#2B2B2D", image: "/produits/macbook-pro-nouveau.webp", imageFit: "contain",
    description: "Le MacBook Pro le plus avancé, avec ce qu'Apple présente comme le meilleur écran d'ordinateur portable au monde.",
    features: ["14″ ou 16″", "Nouvel écran", "Puce Apple Pro", "Noir sidéral ou argent"],
  }),
  appleItem({
    slug: "imac", name: "iMac 24″", category: "Mac", price: 885000,
    art: "laptop", tint: "#9DB0D6", image: "/produits/imac.webp", imageFit: "contain",
    description: "L'ordinateur tout‑en‑un pour la créativité et la productivité, disponible en plusieurs couleurs.",
    features: ["Écran Retina 4,5K", "Puce Apple de la série M", "Tout‑en‑un", "Plusieurs coloris"],
  }),
  appleItem({
    slug: "mac-mini", name: "Mac mini", category: "Mac", price: 425000,
    art: "console-slim", tint: "#DADDE0", image: "/produits/mac-mini.webp", imageFit: "contain",
    description: "Le Mac de bureau le plus compact et le plus abordable. Branchez votre écran, votre clavier, c'est parti.",
    features: ["Ultra‑compact", "Puce Apple de la série M", "Ports en façade", "Silencieux"],
  }),
  appleItem({
    slug: "mac-studio", name: "Mac Studio", category: "Mac", price: 1395000,
    art: "console-box", tint: "#DADDE0", image: "/produits/mac-studio.webp", imageFit: "contain",
    description: "Performances et connectique pour les professionnels de l'image, du son et de la 3D.",
    features: ["Puce Max ou Ultra", "Nombreux ports", "Format compact", "Pensé pour les pros"],
  }),
  appleItem({
    slug: "studio-display", name: "Studio Display", category: "Mac", price: 1050000,
    art: "laptop", tint: "#DADDE0", image: "/produits/studio-display.webp", imageFit: "contain",
    description: "Écran Retina 5K de 27″ avec caméra et haut‑parleurs intégrés, le compagnon idéal du Mac.",
    features: ["27″ Retina 5K", "Caméra intégrée", "Haut‑parleurs", "Thunderbolt"],
  }),
  appleItem({
    slug: "studio-display-xdr", name: "Studio Display XDR", category: "Mac", price: 2100000,
    art: "laptop", tint: "#DADDE0", image: "/produits/studio-display-xdr.webp", imageFit: "contain",
    description: "L'écran Retina XDR 5K ultime pour les flux de travail créatifs et professionnels.",
    features: ["Retina XDR 5K", "HDR", "Pour les créatifs", "Thunderbolt"],
  }),
  // ——— Apple Watch ———
  appleItem({
    slug: "apple-watch-series-12", name: "Apple Watch Series 12", category: "Watch", price: 295000, badge: "Nouveau",
    variants: [{ label: "42 mm", price: 295000 }, { label: "46 mm", price: 325000 }],
    art: "watch", tint: "#D7C9B8", image: "/produits/apple-watch-series-12.webp", imageFit: "cover", featured: true,
    description: "Santé, sommeil, sport et notifications : la montre la plus complète pour le quotidien.",
    features: ["Écran toujours allumé", "Suivi santé", "Suivi du sommeil", "GPS"],
  }),
  appleItem({
    slug: "apple-watch-se-3", name: "Apple Watch SE 3", category: "Watch", price: 175000,
    variants: [{ label: "40 mm", price: 175000 }, { label: "44 mm", price: 195000 }],
    art: "watch", tint: "#2B2B2D", image: "/produits/apple-watch-se-3.webp", imageFit: "cover",
    description: "L'essentiel de l'Apple Watch au meilleur prix : activité, notifications, détection des chutes.",
    features: ["Suivi d'activité", "Détection des chutes", "Notifications", "GPS"],
  }),
  appleItem({
    slug: "apple-watch-ultra-4", name: "Apple Watch Ultra 4", category: "Watch", price: 545000, badge: "Nouveau",
    art: "watch", tint: "#C9C1B5", image: "/produits/apple-watch-ultra-4.webp", imageFit: "cover",
    description: "La montre la plus robuste d'Apple, pour le sport, l'aventure et la plongée.",
    features: ["Boîtier en titane 49 mm", "Très grande autonomie", "GPS double fréquence", "Bouton Action"],
  }),
  // ——— AirPods ———
  appleItem({
    slug: "airpods-pro-3", name: "AirPods Pro 3", category: "Audio", price: 185000, featured: true,
    art: "earbuds", tint: "#F2F0EC", image: "/produits/airpods-pro-3.webp", imageFit: "contain",
    gallery: ["/produits/airpods-pro-3-scene.webp"],
    description: "Réduction de bruit active de référence, suivi du rythme cardiaque et traduction en direct.",
    features: ["Réduction de bruit active", "Suivi cardiaque", "Traduction en direct", "USB‑C"],
  }),
  appleItem({
    slug: "airpods-5", name: "AirPods 5", category: "Audio", price: 105000,
    art: "earbuds", tint: "#F2F0EC", image: "/produits/airpods-5.webp", imageFit: "contain",
    description: "Les AirPods de tous les jours : confortables, faciles à connecter et au son équilibré.",
    features: ["Audio spatial", "Connexion instantanée", "Boîtier USB‑C", "Siri"],
  }),
  appleItem({
    slug: "airpods-max-2", name: "AirPods Max 2", category: "Audio", price: 395000, badge: "Nouveau",
    art: "earbuds", tint: "#9DB6C8", image: "/produits/airpods-max-2.webp", imageFit: "contain",
    description: "Le casque Apple haut de gamme : son haute fidélité, réduction de bruit et confort exceptionnel.",
    features: ["Casque circum‑auriculaire", "Réduction de bruit active", "Audio spatial", "Plusieurs coloris"],
  }),
];
