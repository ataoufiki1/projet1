# Maison Auréline — Prototype storefront premium (Next.js)

Prototype e-commerce complet en français pour une marque fictive de luminaires premium, construit avec une logique **trust-first**, CRO et conformité Google Merchant Center.

## Stack
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS

## Installation
```bash
npm install
npm run dev
```
Ouvrir ensuite: `http://localhost:3000`

## Pages incluses
- `/` Accueil
- `/boutique`
- `/collections` + `/collections/[slug]`
- `/produit/[slug]`
- `/a-propos`
- `/contact`
- `/faq`
- `/livraison-retours`
- `/politique-confidentialite`
- `/cgv`
- `/mentions-legales`
- `/suivi-commande`
- `/panier`
- `/recherche`
- `/wishlist`
- `/inspirations`
- `/avis`
- `404` personnalisée

## Structure projet
- `app/`: routes et pages
- `components/`: composants réutilisables (header, footer, cartes produits)
- `data/store.ts`: fondation de marque + collections + catalogue produits + FAQ
- `public/assets/`: placeholders visuels et guide de remplacement

## Catalogue produit
Le dataset inclut 12 produits premium avec:
- SKU, prix, compare-at price
- descriptions courtes/longues
- dimensions, matières, coloris
- livraison/retours/installations
- statut de stock, badges, suggestions de pièce

## Notes conformité GMC / Google Shopping
Le prototype intègre:
- identité marchande claire (mentions légales, contact)
- politiques de livraison, retours, confidentialité, CGV accessibles
- pages produit riches et cohérentes
- prix transparents et informations de disponibilité
- navigation complète sans pages vides critiques

## Remplacer les placeholders visuels
Voir `public/assets/README.md`.

## Évolution vers Shopify headless / CMS
1. Remplacer `data/store.ts` par une couche API (Shopify Storefront API, Medusa ou CMS headless).
2. Mapper les collections et produits vers routes dynamiques existantes.
3. Ajouter un vrai moteur panier/checkout (Shopify Checkout URL, Stripe, etc.).
4. Brancher les avis vérifiés et l’outil d’emailing.
5. Générer un feed produit GMC (via backend/cron) en conservant les champs normalisés déjà présents.

## Adaptation à un vrai catalogue
- Conserver la structure de type `Product` pour normaliser les données.
- Ajouter images HD, EAN/GTIN, MPN, marque et attributs énergétiques.
- Mettre en place une validation interne pour éviter incohérences prix/stock/titres.
