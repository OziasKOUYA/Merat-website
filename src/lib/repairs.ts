/** Contenus de l'atelier : services, types d'appareils, pannes, créneaux et FAQ. */

export const repairServices = [
  {
    id: "micro-soudure",
    title: "Micro‑soudure",
    text: "Réparation de carte mère au microscope : puces de charge, Face ID, pistes coupées, appareils qui ne s'allument plus.",
    delay: "24 à 72 h",
    icon: "chip",
  },
  {
    id: "ecran",
    title: "Remplacement d'écran",
    text: "Écran cassé, tactile capricieux, taches ou lignes. Qualité d'origine ou compatible, au choix.",
    delay: "Dès 45 min",
    icon: "screen",
  },
  {
    id: "coque",
    title: "Coque & châssis",
    text: "Vitre arrière, châssis tordu, boutons et caméra arrière remplacés pour un appareil comme neuf.",
    delay: "2 à 4 h",
    icon: "phone",
  },
  {
    id: "batterie",
    title: "Batterie & charge",
    text: "Batterie qui se vide, connecteur de charge oxydé ou instable : diagnostic et remplacement.",
    delay: "Dès 30 min",
    icon: "battery",
  },
  {
    id: "oxydation",
    title: "Désoxydation",
    text: "Appareil tombé dans l'eau : nettoyage par ultrasons et contrôle complet des composants.",
    delay: "24 à 48 h",
    icon: "droplet",
  },
  {
    id: "consoles",
    title: "Réparation de consoles",
    text: "PS2 à PS5, Xbox, Switch : port HDMI, surchauffe, lecteur de disque, manettes qui dérivent.",
    delay: "24 à 72 h",
    icon: "gamepad",
  },
  {
    id: "logiciel",
    title: "Logiciel & données",
    text: "Mise à jour, réinstallation du système, transfert et sauvegarde de vos données, comptes et jeux.",
    delay: "Dès 1 h",
    icon: "settings",
  },
  {
    id: "domicile",
    title: "Intervention à domicile",
    text: "Un technicien Merat se déplace chez vous ou au bureau pour les réparations courantes.",
    delay: "Sur rendez‑vous",
    icon: "home",
  },
] as const;

export const deviceTypes = [
  { id: "smartphone", label: "Smartphone", icon: "phone", brands: ["Apple", "Samsung", "Tecno", "Infinix", "Xiaomi", "Autre"] },
  { id: "tablette", label: "Tablette", icon: "tablet", brands: ["Apple", "Samsung", "Lenovo", "Autre"] },
  { id: "ordinateur", label: "Ordinateur", icon: "laptop", brands: ["Apple", "HP", "Dell", "Lenovo", "Autre"] },
  { id: "console", label: "Console", icon: "gamepad", brands: ["PlayStation", "Xbox", "Nintendo", "Autre"] },
  { id: "montre", label: "Montre / audio", icon: "watch", brands: ["Apple", "Samsung", "Autre"] },
  { id: "autre", label: "Autre appareil", icon: "settings", brands: ["Autre"] },
] as const;

export const problems = [
  "Écran cassé",
  "Tactile défectueux",
  "Batterie",
  "Ne charge plus",
  "Ne s'allume plus",
  "Tombé dans l'eau",
  "Vitre arrière / coque",
  "Caméra",
  "Son / micro",
  "Face ID / Touch ID",
  "Surchauffe",
  "Port HDMI",
  "Lecteur de disque",
  "Manette",
  "Logiciel / mise à jour",
  "Autre",
] as const;

/** Créneaux d'ouverture de l'atelier (heure locale de Lomé, GMT). */
export const slotTimes = ["08:30", "09:30", "10:30", "11:30", "14:00", "15:00", "16:00", "17:00"] as const;
export const saturdaySlots = ["09:30", "10:30", "11:30", "14:00", "15:00", "16:00"] as const;

export const slotsFor = (iso: string): readonly string[] => {
  const day = new Date(`${iso}T12:00:00Z`).getUTCDay();
  if (day === 0) return [];
  return day === 6 ? saturdaySlots : slotTimes;
};

/** Prochains jours ouvrés (dimanche exclu), au format AAAA‑MM‑JJ. */
export const nextOpenDays = (count = 12, from = new Date()) => {
  const days: string[] = [];
  const d = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate()));
  while (days.length < count) {
    if (d.getUTCDay() !== 0) days.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return days;
};

export const faq = [
  {
    q: "Le diagnostic est‑il payant ?",
    a: "Non. Nous examinons votre appareil gratuitement et vous donnons un devis précis avant toute intervention. Vous décidez ensuite, sans engagement.",
  },
  {
    q: "Combien de temps dure une réparation d'écran d'iPhone ?",
    a: "Si la pièce est en stock, comptez entre 45 minutes et 2 heures. Vous pouvez attendre sur place ou repasser plus tard.",
  },
  {
    q: "Mes réparations sont‑elles garanties ?",
    a: "Oui. Les pièces et la main‑d'œuvre sont garanties 3 mois. Si le même problème revient, nous reprenons l'appareil gratuitement.",
  },
  {
    q: "Pouvez‑vous réparer un téléphone qui ne s'allume plus ?",
    a: "Très souvent. Notre poste de micro‑soudure permet d'intervenir directement sur la carte mère (puce de charge, alimentation, pistes coupées) quand d'autres réparateurs conseillent de changer d'appareil.",
  },
  {
    q: "Réparez‑vous les anciennes consoles comme la PS2 ou la PS3 ?",
    a: "Oui : lecteur de disque, alimentation, surchauffe, manettes. Nous réparons de la PS2 à la PS5, les Xbox 360, One et Series, ainsi que la Nintendo Switch.",
  },
  {
    q: "Comment se passe une commande sur le site ?",
    a: "Ajoutez vos articles au panier et validez : nous vous rappelons pour confirmer la disponibilité. Vous payez au retrait en boutique ou à la livraison dans Lomé.",
  },
  {
    q: "Mes données sont‑elles en sécurité pendant la réparation ?",
    a: "Nous n'accédons à vos données que si la réparation l'exige, et toujours avec votre accord. Nous pouvons aussi en faire une sauvegarde avant l'intervention.",
  },
] as const;
