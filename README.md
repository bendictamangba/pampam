# PamPam — Boutique de proximité à Lomé

Site vitrine de la boutique **PamPam**, alimentation générale et articles du quotidien au Marché Massalassi (Bokovissimé, Adidogomé), Lomé, Togo.

Le site présente les rayons et produits de la boutique (épicerie, sauces, eaux, vins, boissons, emballage, hygiène, entretien, mode, électroménager, impression & papeterie, téléphonie & WiFi), les horaires d'ouverture et les moyens de contact (téléphone, WhatsApp, formulaire ouvrant WhatsApp). Les prix sont confirmés en boutique ou par WhatsApp.

## Développement local

Prérequis : Node.js 20+ (ou Bun).

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Build et production

```bash
npm run build
npm run start
```

Le déploiement est assuré par Vercel : chaque push sur `main` déclenche un déploiement automatique (configuration dans `vercel.json`, preset Next.js).

## Structure

- `app/` — layout, page d'accueil, styles globaux, API
- `src/components/` — barre de navigation, hero, catalogue, FAQ, formulaire de contact
- `src/data/boutique.ts` — catégories, produits, horaires et textes FR/EN
- `src/assets/images/` — photos réelles des produits et des rayons de la boutique
