# Merat Home Services · site web

Site Next.js 16 (App Router) de **Merat Home Services Center** et de la boutique **Merat Store** (Lomé).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Ce qu'il faut personnaliser

| Quoi | Où |
|---|---|
| Téléphone, WhatsApp, adresse, horaires, réseaux, frais de livraison | `src/lib/site.ts` |
| Produits, prix, variantes, photos | `src/lib/products.ts` (photos dans `public/produits/`, champ `image`) |
| Services de l'atelier, pannes, créneaux, FAQ | `src/lib/repairs.ts` |
| URL du site (SEO) | variable `NEXT_PUBLIC_SITE_URL` (voir `.env.example`) |

## Commandes et réservations

- Les formulaires appellent `/api/commandes` et `/api/reservations` (validation zod, prix recalculés côté serveur, créneau déjà pris refusé).
- Si l'enregistrement échoue, le client voit une erreur avec le numéro de la boutique (jamais une fausse confirmation). Sinon le client peut envoyer un récapitulatif sur WhatsApp.
- Sur Netlify, tout est enregistré dans **Netlify Blobs**, sans configuration : tableau de bord du site → **Blobs** → `commandes` ou `reservations`. Supprimer une réservation libère son créneau.
- En local ou sur un VPS : un fichier par entrée dans `data/commandes/` et `data/reservations/`. Sur Vercel, il faut adapter `src/lib/store.ts`.

## SEO

Métadonnées par page, `sitemap.xml`, `robots.txt`, manifest, image Open Graph, données structurées (LocalBusiness / ElectronicsStore, Product, Service, FAQPage, BreadcrumbList). Après la mise en ligne : déclarez le site dans Google Search Console et créez / reliez la fiche Google Business Profile avec la même adresse et le même téléphone.

## Technique

Tailwind CSS 4 · GSAP + ScrollTrigger + SplitText · Lenis · Motion (mise en scène 3D CSS des vrais téléphones dans le hero, vue microscope animée, déroulés automatiques) · Hugeicons · animations adaptées de React Bits (`src/components/reactbits/`).

## Images produits

Les visuels de `public/produits/` et `public/photos/` proviennent des sites officiels (apple.com/iphone, direct.playstation.com, playstation.com/ps4, xbox.com, nintendo.com, samsung.com/fr) et restent la propriété d’Apple, de Sony, de Microsoft, de Nintendo et de Samsung. Exception : les photos de la PS3 Slim et de la PS2 Slim (`ps3-slim.webp`, `ps2-slim.webp`) viennent de Wikimedia Commons (Evan-Amos, domaine public). Ils sont utilisés pour présenter des produits réellement vendus en boutique ; à retirer si la marque le demande. Les produits sans visuel affichent une illustration vectorielle tant qu'une photo n'est pas fournie (`image` dans `src/lib/products.ts`).

## Modèle 3D du hero et mode sombre

- Le téléphone 3D du hero est le modèle officiel Apple de l'iPhone 17 Pro (fichier AR `.usdz` publié sur apple.com), converti en GLB puis optimisé : `public/models/iphone-17-pro.glb` (1,1 Mo). Pour en optimiser un autre : `node scripts/optimize-glb.mjs entree.glb sortie.glb`.
- Mode sombre : bouton soleil/lune dans l'en‑tête, choix mémorisé, thème du système par défaut. Les couleurs sont des variables CSS (`src/app/globals.css`, blocs `:root` et `.dark`).
