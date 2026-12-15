import heroImg from '@/src/assets/images/hero_boutique_reelle.jpg';
import catAlimentationImg from '@/src/assets/images/categorie_alimentation_reelle.jpg';
import catBoissonsImg from '@/src/assets/images/categorie_boissons_reelle.jpg';
import catEmballageImg from '@/src/assets/images/categorie_emballage_reelle.jpg';
import catMaisonImg from '@/src/assets/images/categorie_maison_reelle.jpg';
import catModeImg from '@/src/assets/images/categorie_mode_reelle.jpg';
import catElectromenagerImg from '@/src/assets/images/categorie_electromenager_reel.jpg';
import catPapeterieImg from '@/src/assets/images/categorie_papeterie_reelle.jpg';
import produitAlimentsBaseImg from '@/src/assets/images/produit_aliments_base_reel.jpg';
import produitMayonnaisesImg from '@/src/assets/images/produit_mayonaises_reel.jpg';
import produitHuilesEpicesImg from '@/src/assets/images/produit_huiles_epices_reel.jpg';
import produitPureWaterImg from '@/src/assets/images/produit_pure_water_reel.jpg';
import produitVinsImg from '@/src/assets/images/produit_vins_reel.jpg';
import produitBoissonsEnergisantesImg from '@/src/assets/images/produit_boissons_energisantes_reelle.jpg';
import produitSachetsImg from '@/src/assets/images/produit_sachets_reel.jpg';
import produitGobeletsImg from '@/src/assets/images/produit_gobelets_reel.jpg';
import produitDentifricesImg from '@/src/assets/images/produit_dentifrices_reel.jpg';
import produitAntiMoustiquesImg from '@/src/assets/images/produit_anti_moustiques_reel.jpg';
import produitCirageImg from '@/src/assets/images/produit_cirage_allumettes_reel.jpg';
import produitChaussuresImg from '@/src/assets/images/produit_chaussures_reel.jpg';
import produitTermousseImg from '@/src/assets/images/produit_termousse_reel.jpg';
import produitPapeterieImg from '@/src/assets/images/produit_papeterie_plans_reel.jpg';
import produitWifiImg from '@/src/assets/images/produit_recharge_wifi_reel.jpg';

export type Lang = 'fr' | 'en';

export type CategoryId =
  | 'alimentation'
  | 'sauces'
  | 'eaux'
  | 'vins'
  | 'boissons'
  | 'emballage'
  | 'hygiene'
  | 'maison'
  | 'mode'
  | 'electromenager'
  | 'papeterie'
  | 'wifi';

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface CategoryMeta {
  id: CategoryId;
  label: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlight: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
}

export interface ProductItem {
  id: string;
  category: CategoryId;
  name: LocalizedText;
  description: LocalizedText;
  unit: LocalizedText;
  priceCfa: number;
  priceMode: 'from' | 'fixed' | 'variable';
  variableLabel?: LocalizedText;
  availability: LocalizedText;
  imageSrc: string;
  imageAlt: LocalizedText;
  specs: {
    fr: [string, string][];
    en: [string, string][];
  };
}

export const HERO_MEDIA = {
  src: heroImg.src,
  alt: {
    fr: "Rayons de la boutique PamPam à Lomé : boissons fraîches, papeterie et articles du quotidien",
    en: 'Shelves at PamPam store in Lomé: chilled drinks, stationery and everyday items',
  },
};

export const STORE_DETAILS = {
  brand: 'PamPam',
  phoneDisplay: '+228 92 17 75 98',
  phoneHref: 'tel:+22892177598',
  whatsappHref: 'https://wa.me/22892177598',
  email: 'bonjour@pam-boutique.tg',
  addressLine1: 'Marché Massalassi, Adidogomé',
  addressLine2: 'Bokovissimé, Lomé, Togo',
};

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'alimentation',
    label: { fr: 'Alimentation', en: 'Food & Pantry' },
    subtitle: {
      fr: 'Denrées de base · Garri, riz & sucre',
      en: 'Everyday staples · Garri, rice & sugar',
    },
    description: {
      fr: 'Garri, riz et sucre en sachets pour la cuisine de tous les jours.',
      en: 'Garri, rice and sugar in packs for everyday cooking.',
    },
    highlight: {
      fr: 'Arrivage régulier en boutique',
      en: 'Restocked daily in store',
    },
    imageSrc: catAlimentationImg.src,
    imageAlt: {
      fr: 'Sacs de riz et denrées de base en boutique chez PamPam',
      en: 'Bags of rice and staple foods in store at PamPam',
    },
  },
  {
    id: 'sauces',
    label: { fr: 'Sauces & Condiments', en: 'Sauces & Condiments' },
    subtitle: {
      fr: 'Mayonnaises · Huiles & épices',
      en: 'Mayonnaise · Oils & spices',
    },
    description: {
      fr: 'Mayonnaises, huiles de cuisine et condiments pour assaisonner vos plats.',
      en: 'Mayonnaise, cooking oils and condiments to season your meals.',
    },
    highlight: {
      fr: 'Formats pour la maison et les fêtes',
      en: 'Home and event sizes',
    },
    imageSrc: produitMayonnaisesImg.src,
    imageAlt: {
      fr: 'Mayonnaises et sauces en boutique chez PamPam',
      en: 'Mayonnaise and sauces in store at PamPam',
    },
  },
  {
    id: 'eaux',
    label: { fr: 'Eaux', en: 'Water' },
    subtitle: {
      fr: 'Pure Water · Eau fraîche',
      en: 'Pure Water · Chilled water',
    },
    description: {
      fr: 'Eaux purifiées en bouteilles et sachets, fraîches au comptoir chaque jour.',
      en: 'Purified water in bottles and sachets, chilled at the counter every day.',
    },
    highlight: {
      fr: 'Service frais prêt à emporter',
      en: 'Chilled and ready to go',
    },
    imageSrc: produitPureWaterImg.src,
    imageAlt: {
      fr: 'Eaux purifiées fraîches en boutique chez PamPam',
      en: 'Chilled purified water in store at PamPam',
    },
  },
  {
    id: 'vins',
    label: { fr: 'Vins', en: 'Wines' },
    subtitle: {
      fr: 'Rouges · Blancs · Rosés',
      en: 'Red · White · Rosé',
    },
    description: {
      fr: 'Vins rouges, blancs et rosés pour vos repas et réceptions.',
      en: 'Red, white and rosé wines for your meals and gatherings.',
    },
    highlight: {
      fr: 'Sélection pour vos réceptions',
      en: 'A selection for your gatherings',
    },
    imageSrc: produitVinsImg.src,
    imageAlt: {
      fr: 'Sélection de vins en boutique chez PamPam',
      en: 'Selection of wines in store at PamPam',
    },
  },
  {
    id: 'boissons',
    label: { fr: 'Boissons Énergisantes & Jus', en: 'Energy Drinks & Juices' },
    subtitle: {
      fr: 'Boissons toniques · Jus',
      en: 'Energy drinks · Juices',
    },
    description: {
      fr: 'Boissons énergisantes et jus pour la journée et vos événements.',
      en: 'Energy drinks and juices for the day and your events.',
    },
    highlight: {
      fr: 'Service frais prêt à emporter',
      en: 'Chilled and ready to go',
    },
    imageSrc: catBoissonsImg.src,
    imageAlt: {
      fr: 'Sélection de vins, eaux minérales et jus de fruits chez PamPam',
      en: 'Selection of wines, mineral water and fruit juices at PamPam',
    },
  },
  {
    id: 'emballage',
    label: { fr: 'Emballage & Jetables', en: 'Packaging & Disposables' },
    subtitle: {
      fr: 'Sachets solides · Gobelets & couverts',
      en: 'Sturdy pouches · Cups & cutlery',
    },
    description: {
      fr: 'Sachets de conservation 1 L, gobelets, cuillères et couverts jetables pour la maison et vos événements.',
      en: '1 L storage pouches, cups, spoons and disposable tableware for home use and events.',
    },
    highlight: {
      fr: 'Formats économiques et lots fêtes',
      en: 'Value packs & event bundles',
    },
    imageSrc: catEmballageImg.src,
    imageAlt: {
      fr: 'Piles de gobelets, assiettes et articles jetables chez PamPam',
      en: 'Stacks of disposable cups, plates and tableware at PamPam',
    },
  },
  {
    id: 'hygiene',
    label: { fr: 'Hygiène & Beauté', en: 'Hygiene & Beauty' },
    subtitle: {
      fr: 'Dentifrices familiaux',
      en: 'Family toothpaste',
    },
    description: {
      fr: 'Dentifrices pour toute la famille, pour le quotidien.',
      en: 'Toothpaste for the whole family, for everyday use.',
    },
    highlight: {
      fr: 'Pour toute la famille',
      en: 'For the whole family',
    },
    imageSrc: produitDentifricesImg.src,
    imageAlt: {
      fr: 'Dentifrices en boutique chez PamPam',
      en: 'Toothpaste in store at PamPam',
    },
  },
  {
    id: 'maison',
    label: { fr: 'Entretien Maison', en: 'Home Care' },
    subtitle: {
      fr: 'Anti-moustiques · Cirage & allumettes',
      en: 'Mosquito care · Polish & matches',
    },
    description: {
      fr: 'Essentiels du foyer : sprays et spirales anti-moustiques, cirage et allumettes.',
      en: 'Household essentials: mosquito sprays and coils, shoe polish and matches.',
    },
    highlight: {
      fr: 'Indispensables à petits prix',
      en: 'Everyday household essentials',
    },
    imageSrc: catMaisonImg.src,
    imageAlt: {
      fr: 'Sprays anti-moustiques et produits d’entretien de la maison chez PamPam',
      en: 'Mosquito sprays and home care products at PamPam',
    },
  },
  {
    id: 'mode',
    label: { fr: 'Mode', en: 'Footwear & Style' },
    subtitle: {
      fr: 'Chaussures hommes, femmes & enfants',
      en: 'Men, women & kids footwear',
    },
    description: {
      fr: 'Chaussures et sandales confortables à semelle souple, pensées pour la marche quotidienne et les sorties.',
      en: 'Comfortable everyday shoes and sandals with flexible soles for daily wear.',
    },
    highlight: {
      fr: 'Essayage directement sur place',
      en: 'Try sizes directly in store',
    },
    imageSrc: catModeImg.src,
    imageAlt: {
      fr: 'Chaussures et sandales de tous les jours exposées chez PamPam',
      en: 'Everyday sneakers and leather sandals displayed at PamPam',
    },
  },
  {
    id: 'electromenager',
    label: { fr: 'Électroménager', en: 'Appliances' },
    subtitle: {
      fr: 'Thermos isothermes & petit équipement',
      en: 'Insulated flasks & small gear',
    },
    description: {
      fr: 'Bouteilles isothermes (termousses) et accessoires pratiques pour conserver vos boissons chaudes ou glacées.',
      en: 'Insulated thermos flasks and practical daily accessories to keep drinks hot or cold all day.',
    },
    highlight: {
      fr: 'Matériel durable et vérifié',
      en: 'Durable, tested daily gear',
    },
    imageSrc: catElectromenagerImg.src,
    imageAlt: {
      fr: 'Thermos isothermes et petit électroménager en rayon chez PamPam',
      en: 'Insulated thermos flasks and small appliances on shelves at PamPam',
    },
  },
  {
    id: 'papeterie',
    label: { fr: 'Impression & Papeterie', en: 'Printing & Stationery' },
    subtitle: {
      fr: 'Tirage de plan · Calques · Photocopies',
      en: 'Plan printing · Tracing paper · Photocopies',
    },
    description: {
      fr: 'Impression rapide, photocopies, tirage de plans, papiers calques et chemises cartonnées.',
      en: 'Fast printing, photocopies, architectural plan printing, tracing paper and folders.',
    },
    highlight: {
      fr: 'Service comptoir sans attente',
      en: 'Quick counter service',
    },
    imageSrc: catPapeterieImg.src,
    imageAlt: {
      fr: 'Chemises cartonnées et fournitures de papeterie chez PamPam',
      en: 'Cardboard folders and stationery supplies at PamPam',
    },
  },
  {
    id: 'wifi',
    label: { fr: 'Téléphonie & WiFi', en: 'Phone & WiFi' },
    subtitle: {
      fr: 'Recharges WiFi · Forfaits internet',
      en: 'WiFi top-ups · Data bundles',
    },
    description: {
      fr: 'Recharge WiFi et forfaits internet disponibles au comptoir.',
      en: 'WiFi top-ups and data bundles available at the counter.',
    },
    highlight: {
      fr: 'Disponible tous les jours',
      en: 'Available every day',
    },
    imageSrc: produitWifiImg.src,
    imageAlt: {
      fr: 'Recharge WiFi et forfaits internet chez PamPam',
      en: 'WiFi top-ups and data bundles at PamPam',
    },
  },
];

export const SHOWCASE_GROUPS: {
  categoryId: CategoryId;
  imageSrc: string;
  imageAlt: LocalizedText;
}[] = [
  {
    categoryId: 'alimentation',
    imageSrc: catAlimentationImg.src,
    imageAlt: {
      fr: 'Rayon alimentation générale : huiles, riz, garri, sucre et sauces',
      en: 'Food & pantry aisle: cooking oils, rice, garri, sugar and sauces',
    },
  },
  {
    categoryId: 'vins',
    imageSrc: catBoissonsImg.src,
    imageAlt: {
      fr: 'Vins rouges et blancs, eaux minérales et jus de fruits',
      en: 'Red and white wines, mineral water and fruit juices',
    },
  },
  {
    categoryId: 'emballage',
    imageSrc: catEmballageImg.src,
    imageAlt: {
      fr: 'Sachets de conservation, gobelets jetables, thermos et articles maison',
      en: 'Storage pouches, disposable cups, thermos and home essentials',
    },
  },
  {
    categoryId: 'mode',
    imageSrc: catModeImg.src,
    imageAlt: {
      fr: 'Chaussures et sandales pour hommes, femmes et enfants',
      en: 'Footwear and sandals for men, women and children',
    },
  },
  {
    categoryId: 'papeterie',
    imageSrc: catPapeterieImg.src,
    imageAlt: {
      fr: 'Tirage de plan, papier calque, chemises de bureau et recharges WiFi',
      en: 'Plan printing, tracing paper, office folders and WiFi top-ups',
    },
  },
  {
    categoryId: 'maison',
    imageSrc: heroImg.src,
    imageAlt: {
      fr: 'Rayons complets maison, hygiène et dépannage quotidien à Adidogomé',
      en: 'Home care, hygiene and everyday convenience shelves in Adidogomé',
    },
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'aliments-base',
    category: 'alimentation',
    name: { fr: 'Garri, Sucre & Riz', en: 'Garri, Sugar & Rice' },
    description: {
      fr: 'Denrées de première nécessité sélectionnées pour la cuisine quotidienne.',
      en: 'Carefully selected staple foods for everyday home cooking.',
    },
    unit: { fr: 'Mesure / Sachet 1 kg', en: '1 kg pack / measure' },
    priceCfa: 1200,
    priceMode: 'variable',
    variableLabel: { fr: 'Tarif du jour', en: 'Daily rate' },
    availability: { fr: 'En boutique', en: 'In store' },
    imageSrc: produitAlimentsBaseImg.src,
    imageAlt: {
      fr: 'Garri, sucre et riz en boutique',
      en: 'Garri, sugar and rice in store',
    },
    specs: {
      fr: [
        ['Produits', 'Garri, sucre, riz, farine'],
        ['Usage', 'Cuisine quotidienne'],
        ['Disponibilité', 'Stock permanent au Marché Massalassi'],
      ],
      en: [
        ['Items', 'Garri, sugar, rice, flour'],
        ['Use', 'Everyday cooking'],
        ['Availability', 'Always stocked at Massalassi Market'],
      ],
    },
  },
  {
    id: 'mayonnaises',
    category: 'sauces',
    name: { fr: 'Mayonnaises & Sauces', en: 'Mayonnaise & Sauces' },
    description: {
      fr: 'Mayonnaises onctueuses et sauces d’accompagnement pour vos plats.',
      en: 'Creamy mayonnaise and table sauces to pair with your meals.',
    },
    unit: { fr: 'Pot / Flacon', en: 'Jar / Bottle' },
    priceCfa: 1000,
    priceMode: 'variable',
    variableLabel: { fr: 'Selon format', en: 'By jar size' },
    availability: { fr: 'En boutique', en: 'In store' },
    imageSrc: produitMayonnaisesImg.src,
    imageAlt: {
      fr: 'Sachets de mayonnaise et sauces',
      en: 'Mayonnaise and sauce sachets',
    },
    specs: {
      fr: [
        ['Variétés', 'Mayonnaise classique, sauces d’assaisonnement'],
        ['Format', 'Pot verre ou flacon souple'],
        ['Conservation', 'À température ambiante avant ouverture'],
      ],
      en: [
        ['Types', 'Classic mayonnaise, table sauces'],
        ['Format', 'Glass jar or squeeze bottle'],
        ['Storage', 'Ambient before opening'],
      ],
    },
  },
  {
    id: 'huiles-epices',
    category: 'sauces',
    name: { fr: 'Huiles & Condiments', en: 'Cooking Oils & Condiments' },
    description: {
      fr: 'Huiles végétales, sel, poivre et assaisonnements du garde-manger.',
      en: 'Vegetable cooking oils, sea salt, pepper and pantry seasonings.',
    },
    unit: { fr: 'Bouteille 1 L', en: '1 L bottle' },
    priceCfa: 1800,
    priceMode: 'variable',
    variableLabel: { fr: 'Selon arrivage', en: 'Market rate' },
    availability: { fr: 'En boutique', en: 'In store' },
    imageSrc: produitHuilesEpicesImg.src,
    imageAlt: {
      fr: 'Pots d’épices et condiments en rayon',
      en: 'Spice jars and condiments on the shelf',
    },
    specs: {
      fr: [
        ['Contenance', '500 ml et 1 L'],
        ['Usage', 'Cuisson et assaisonnement'],
        ['Conditionnement', 'Bouteille scellée'],
      ],
      en: [
        ['Volume', '500 ml & 1 L'],
        ['Use', 'Cooking and seasoning'],
        ['Packaging', 'Sealed bottle'],
      ],
    },
  },
  {
    id: 'pure-water',
    category: 'eaux',
    name: { fr: 'Pure Water & Eau Minérale', en: 'Pure Water & Mineral Water' },
    description: {
      fr: 'Eau purifiée fraîche et bouteilles d’eau minérale pour la journée.',
      en: 'Chilled purified water and bottled mineral water for daily hydration.',
    },
    unit: { fr: '500 ml / 1,5 L / Lot', en: '500 ml / 1.5 L / Pack' },
    priceCfa: 500,
    priceMode: 'from',
    availability: { fr: 'Frais en rayon', en: 'Chilled in store' },
    imageSrc: produitPureWaterImg.src,
    imageAlt: {
      fr: 'Eaux purifiées et eaux minérales fraîches',
      en: 'Chilled purified and mineral water bottles',
    },
    specs: {
      fr: [
        ['Formats', 'Sachet, 500 ml, 1,5 L'],
        ['Température', 'Disponible au frais'],
        ['Usage', 'Hydratation quotidienne'],
      ],
      en: [
        ['Sizes', 'Pouch, 500 ml, 1.5 L'],
        ['Temperature', 'Available chilled'],
        ['Use', 'Everyday hydration'],
      ],
    },
  },
  {
    id: 'vins',
    category: 'vins',
    name: { fr: 'Vins Rouges, Blancs & Rosés', en: 'Red, White & Rosé Wines' },
    description: {
      fr: 'Une cave accessible pour vos repas de famille, dîners et célébrations.',
      en: 'Curated bottles for family dinners, gifts and celebrations.',
    },
    unit: { fr: 'Bouteille 75 cl', en: '750 ml bottle' },
    priceCfa: 4500,
    priceMode: 'from',
    availability: { fr: 'En boutique', en: 'In store' },
    imageSrc: produitVinsImg.src,
    imageAlt: {
      fr: 'Bouteilles de vins rouges, blancs et rosés',
      en: 'Red, white and rosé wine bottles',
    },
    specs: {
      fr: [
        ['Couleurs', 'Rouge, blanc sec, rosé'],
        ['Occasion', 'Repas et célébrations'],
        ['Conseil', 'Sélection disponible au comptoir'],
      ],
      en: [
        ['Styles', 'Red, crisp white, rosé'],
        ['Occasion', 'Meals and celebrations'],
        ['Guidance', 'In-store counter selection'],
      ],
    },
  },
  {
    id: 'boissons-energisantes',
    category: 'boissons',
    name: { fr: 'Boissons Énergisantes & Jus', en: 'Energy Drinks & Juices' },
    description: {
      fr: 'Boissons revitalisantes en canette et jus de fruits bien frais.',
      en: 'Revitalizing canned energy drinks and chilled fruit juices.',
    },
    unit: { fr: 'Canette / Bouteille', en: 'Can / Bottle' },
    priceCfa: 800,
    priceMode: 'from',
    availability: { fr: 'Frais en rayon', en: 'Chilled in store' },
    imageSrc: produitBoissonsEnergisantesImg.src,
    imageAlt: {
      fr: 'Boissons énergisantes et jus frais',
      en: 'Energy drinks and chilled fruit juices',
    },
    specs: {
      fr: [
        ['Format', 'Canette 250 ml – 330 ml / Bouteille'],
        ['Service', 'Réfrigéré toute la journée'],
        ['Usage', 'Pause fraîcheur & vitalité'],
      ],
      en: [
        ['Format', '250 ml – 330 ml can / Bottle'],
        ['Serving', 'Refrigerated all day'],
        ['Use', 'Refreshment and energy'],
      ],
    },
  },
  {
    id: 'sachets',
    category: 'emballage',
    name: { fr: 'Sachets de Conservation', en: 'Storage & Packaging Pouches' },
    description: {
      fr: 'Sachets pratiques et résistants pour l’emballage alimentaire et la vente.',
      en: 'Sturdy, practical pouches for food storage and everyday wrapping.',
    },
    unit: { fr: 'Lot · Contenance 1 L', en: 'Pack · 1 L capacity' },
    priceCfa: 300,
    priceMode: 'from',
    availability: { fr: 'En boutique', en: 'In store' },
    imageSrc: produitSachetsImg.src,
    imageAlt: {
      fr: 'Sachets d’emballage et conservation',
      en: 'Packaging and storage pouches',
    },
    specs: {
      fr: [
        ['Contenance', '1 litre'],
        ['Usage', 'Emballage et conservation'],
        ['Qualité', 'Épais et résistant'],
      ],
      en: [
        ['Capacity', '1 litre'],
        ['Use', 'Packaging and storage'],
        ['Quality', 'Thick and durable'],
      ],
    },
  },
  {
    id: 'gobelets-jetables',
    category: 'emballage',
    name: { fr: 'Gobelets & Couverts Jetables', en: 'Cups & Disposable Cutlery' },
    description: {
      fr: 'Gobelets, cuillères, fourchettes et assiettes jetables pour vos événements.',
      en: 'Cups, spoons, forks and disposable tableware for gatherings and events.',
    },
    unit: { fr: 'Paquet événement', en: 'Event pack' },
    priceCfa: 1500,
    priceMode: 'from',
    availability: { fr: 'En boutique', en: 'In store' },
    imageSrc: produitGobeletsImg.src,
    imageAlt: {
      fr: 'Gobelets et couverts jetables',
      en: 'Disposable cups and cutlery',
    },
    specs: {
      fr: [
        ['Articles', 'Gobelets, cuillères, couverts'],
        ['Usage', 'Réceptions, anniversaires, pauses café'],
        ['Conditionnement', 'Paquet hygiénique'],
      ],
      en: [
        ['Items', 'Cups, spoons, cutlery'],
        ['Use', 'Events, parties, coffee breaks'],
        ['Packaging', 'Sealed hygienic pack'],
      ],
    },
  },
  {
    id: 'dentifrices',
    category: 'hygiene',
    name: { fr: 'Dentifrices Familiaux', en: 'Family Toothpaste' },
    description: {
      fr: 'Pâtes dentifrices de qualité pour toute la famille, à tarif accessible.',
      en: 'Daily fluoride toothpaste for the whole family at an affordable price.',
    },
    unit: { fr: 'Tube individuel', en: 'Single tube' },
    priceCfa: 800,
    priceMode: 'from',
    availability: { fr: 'En boutique', en: 'In store' },
    imageSrc: produitDentifricesImg.src,
    imageAlt: {
      fr: 'Tubes de dentifrice et hygiène familiale',
      en: 'Toothpaste tubes and daily hygiene items',
    },
    specs: {
      fr: [
        ['Public', 'Adultes et enfants'],
        ['Format', 'Tube 75 ml – 100 ml'],
        ['Atout', 'Hygiène quotidienne au juste prix'],
      ],
      en: [
        ['For', 'Adults and children'],
        ['Format', '75 ml – 100 ml tube'],
        ['Benefit', 'Everyday care at fair value'],
      ],
    },
  },
  {
    id: 'anti-moustiques',
    category: 'maison',
    name: { fr: 'Anti-Moustiques', en: 'Mosquito Repellents' },
    description: {
      fr: 'Sprays et spirales anti-moustiques pour protéger la maison toute l’année.',
      en: 'Mosquito sprays and coils to keep your home protected year-round.',
    },
    unit: { fr: 'Spray / Boîte', en: 'Spray / Box' },
    priceCfa: 2500,
    priceMode: 'from',
    availability: { fr: 'En boutique', en: 'In store' },
    imageSrc: produitAntiMoustiquesImg.src,
    imageAlt: {
      fr: 'Produits de protection anti-moustiques pour la maison',
      en: 'Household mosquito protection sprays and coils',
    },
    specs: {
      fr: [
        ['Formats', 'Sprays aérosols, spirales'],
        ['Usage', 'Intérieur et terrasse'],
        ['Efficacité', 'Protection nocturne durable'],
      ],
      en: [
        ['Types', 'Aerosol sprays, coils'],
        ['Use', 'Indoors and patio'],
        ['Effect', 'Long-lasting evening protection'],
      ],
    },
  },
  {
    id: 'cirage-allumettes',
    category: 'maison',
    name: { fr: 'Cirage & Allumettes', en: 'Shoe Polish & Matches' },
    description: {
      fr: 'Cirage pour entretenir vos souliers et boîtes d’allumettes pour la cuisine.',
      en: 'Shoe polish for leather care and safety matchboxes for the kitchen.',
    },
    unit: { fr: 'Boîte / Lot', en: 'Tin / Pack' },
    priceCfa: 500,
    priceMode: 'fixed',
    availability: { fr: 'En boutique', en: 'In store' },
    imageSrc: produitCirageImg.src,
    imageAlt: {
      fr: 'Cirage pour chaussures et allumettes',
      en: 'Shoe polish and household matches',
    },
    specs: {
      fr: [
        ['Articles', 'Cirage noir/marron, allumettes'],
        ['Usage', 'Entretien chaussures et foyer'],
        ['Format', 'Petit conditionnement pratique'],
      ],
      en: [
        ['Items', 'Black/brown polish, matches'],
        ['Use', 'Footwear and kitchen'],
        ['Format', 'Compact pack'],
      ],
    },
  },
  {
    id: 'chaussures',
    category: 'mode',
    name: { fr: 'Chaussures & Sandales', en: 'Shoes & Sandals' },
    description: {
      fr: 'Modèles hommes, femmes et enfants alliant tenue élégante et semelle souple.',
      en: 'Men, women and children styles combining clean design and flexible comfort.',
    },
    unit: { fr: 'La paire', en: 'Per pair' },
    priceCfa: 12000,
    priceMode: 'variable',
    variableLabel: { fr: 'Selon modèle', en: 'By style' },
    availability: { fr: 'Selon pointures', en: 'Selected sizes' },
    imageSrc: produitChaussuresImg.src,
    imageAlt: {
      fr: 'Chaussures décontractées et sandales en cuir',
      en: 'Casual sneakers and leather sandals',
    },
    specs: {
      fr: [
        ['Public', 'Hommes, femmes, enfants'],
        ['Confort', 'Semelle souple et légère'],
        ['Service', 'Essayage libre en boutique'],
      ],
      en: [
        ['For', 'Men, women, children'],
        ['Comfort', 'Soft flexible sole'],
        ['Service', 'Try in store'],
      ],
    },
  },
  {
    id: 'termousse',
    category: 'electromenager',
    name: { fr: 'Termousse Isotherme', en: 'Insulated Thermos Flask' },
    description: {
      fr: 'Bouteille isotherme robuste pour garder eau glacée, café ou thé toute la journée.',
      en: 'Durable insulated bottle keeping water ice-cold or tea piping hot all day.',
    },
    unit: { fr: 'À l’unité', en: 'Single unit' },
    priceCfa: 15000,
    priceMode: 'variable',
    variableLabel: { fr: 'Selon contenance', en: 'By capacity' },
    availability: { fr: 'En boutique', en: 'In store' },
    imageSrc: produitTermousseImg.src,
    imageAlt: {
      fr: 'Bouteille isotherme en acier inoxydable',
      en: 'Stainless steel insulated thermos bottle',
    },
    specs: {
      fr: [
        ['Matériau', 'Acier inoxydable double paroi'],
        ['Performance', 'Chaud ou froid longue durée'],
        ['Usage', 'Bureau, chantier, déplacements'],
      ],
      en: [
        ['Material', 'Double-wall stainless steel'],
        ['Performance', 'Long-lasting hot or cold retention'],
        ['Use', 'Office, commute, travel'],
      ],
    },
  },
  {
    id: 'papeterie-plans',
    category: 'papeterie',
    name: { fr: 'Tirage de Plan & Papeterie', en: 'Plan Printing & Stationery' },
    description: {
      fr: 'Impression, photocopies, tirage de plans, calques, chemises et fournitures.',
      en: 'Fast printing, photocopies, blueprint plans, tracing paper and office folders.',
    },
    unit: { fr: 'La feuille / tirage', en: 'Per sheet / print' },
    priceCfa: 200,
    priceMode: 'from',
    availability: { fr: 'Service immédiat', en: 'Immediate service' },
    imageSrc: produitPapeterieImg.src,
    imageAlt: {
      fr: 'Tirage de plans, calques et chemises de bureau',
      en: 'Blueprint printing, tracing paper and folders',
    },
    specs: {
      fr: [
        ['Services', 'Tirage de plan, impression, photocopie'],
        ['Fournitures', 'Papiers calques, chemises, stylos'],
        ['Délai', 'Réalisé sur place sans rendez-vous'],
      ],
      en: [
        ['Services', 'Plan printing, printing, photocopying'],
        ['Supplies', 'Tracing paper, folders, pens'],
        ['Turnaround', 'Walk-in counter service'],
      ],
    },
  },
  {
    id: 'recharge-wifi',
    category: 'wifi',
    name: { fr: 'Recharge WiFi & Forfaits', en: 'WiFi Top-Ups & Data Plans' },
    description: {
      fr: 'Recharges internet et tickets WiFi rapides pour rester connecté au quartier.',
      en: 'Quick internet top-ups and WiFi vouchers to stay connected anytime.',
    },
    unit: { fr: 'Ticket / Forfait', en: 'Voucher / Plan' },
    priceCfa: 500,
    priceMode: 'from',
    availability: { fr: 'Disponible au comptoir', en: 'Available at counter' },
    imageSrc: produitWifiImg.src,
    imageAlt: {
      fr: 'Service de recharge WiFi et forfaits internet chez PamPam',
      en: 'WiFi top-up and internet plan counter at PamPam',
    },
    specs: {
      fr: [
        ['Formules', 'Recharges et forfaits internet'],
        ['Activation', 'Immédiate en boutique'],
        ['Usage', 'Téléphone, tablette et ordinateur'],
      ],
      en: [
        ['Options', 'Data top-ups and WiFi plans'],
        ['Activation', 'Instant at the counter'],
        ['Use', 'Phone, tablet and laptop'],
      ],
    },
  },
];

export const FORMAT_CFA = (amount: number): string => {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`;
};

export const productPriceLabel = (product: ProductItem, lang: Lang): string => {
  if (product.priceMode === 'variable') {
    return (
      product.variableLabel?.[lang] ??
      (lang === 'fr' ? 'Tarif en boutique' : 'In-store rate')
    );
  }
  const formatted = FORMAT_CFA(product.priceCfa);
  if (product.priceMode === 'from') {
    return lang === 'fr' ? `Dès ${formatted}` : `From ${formatted}`;
  }
  return formatted;
};

export const STORE_HOURS = [
  {
    day: { fr: 'Lundi – Samedi', en: 'Monday – Saturday' },
    hours: '07:00 – 21:30',
    note: { fr: 'Service continu', en: 'Open all day' },
  },
  {
    day: { fr: 'Dimanche', en: 'Sunday' },
    hours: '09:00 – 21:00',
    note: { fr: 'Ouvert toute la journée', en: 'Full Sunday hours' },
  },
];

export const COMMITMENTS = [{number:"01.",title:{fr:"Un comptoir unique pour la cuisine et le dépannage",en:"One counter for kitchen staples and daily errands"},description:{fr:"Plutôt que de multiplier les arrêts, passez prendre garri, riz, huile, eau fraîche ou produits d’hygiène au même endroit, du matin jusqu’à 21h30.",en:"Save extra trips across town: pick up garri, rice, cooking oil, chilled water or home care items in one stop from 7:00 AM to 9:30 PM."}},{number:"02.",title:{fr:"Tirage de plans, papeterie et WiFi sur place",en:"Walk-in plan printing, stationery and WiFi top-ups"},description:{fr:"Étudiants, techniciens et habitants du quartier trouvent au comptoir photocopies, tirage de plans, feuilles calques, chemises et recharges internet sans attente.",en:"Students, builders and neighbors rely on our counter for quick photocopying, architectural plan printing, tracing sheets, folders and data top-ups."}},{number:"03.",title:{fr:"Vérification rapide par WhatsApp",en:"Quick WhatsApp checks"},description:{fr:"Un doute sur une pointure de chaussures, un format de bouteille ou un lot pour une cérémonie ? Un message au +228 92 17 75 98 suffit avant de vous déplacer.",en:"Need to check a shoe size, bottle format or event pack? Send a quick message to +228 92 17 75 98 before heading over."}}];

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const FAQ_ITEMS: FaqItem[] = [{id:"paiement",question:{fr:"Quels moyens de paiement acceptez-vous en boutique ?",en:"Which payment methods are accepted in store?"},answer:{fr:"Nous acceptons les paiements en espèces (FCFA) ainsi que les règlements par Mobile Money (Mixx by Yas et Flooz) directement au comptoir.",en:"We accept cash payments in FCFA as well as Mobile Money transfers (Mixx by Yas and Flooz) directly at the counter."}},{id:"tirage-plans",question:{fr:"Faut-il prendre rendez-vous pour le tirage de plans et la papeterie ?",en:"Do I need an appointment for plan printing and stationery?"},answer:{fr:"Non, le service d’impression, photocopie, tirage de plans, calques et recharges WiFi est assuré sans rendez-vous tout au long de nos horaires d’ouverture.",en:"No appointment is needed. Plan printing, photocopying, tracing paper supplies and WiFi top-ups are available walk-in throughout our opening hours."}},{id:"disponibilite",question:{fr:"Comment vérifier si un article ou un format est disponible avant de passer ?",en:"How can I check if an item or size is in stock before visiting?"},answer:{fr:"Vous pouvez nous appeler au +228 92 17 75 98, nous écrire sur WhatsApp ou utiliser le formulaire ci-dessous : nous confirmons le stock et le tarif exact en FCFA.",en:"Call us at +228 92 17 75 98, message us on WhatsApp, or use the contact form below to confirm live stock and exact FCFA pricing."}},{id:"evenements",question:{fr:"Proposez-vous des quantités pour les cérémonies et événements ?",en:"Do you carry larger quantities for events and celebrations?"},answer:{fr:"Oui, notamment pour les packs d’eau, vins, boissons énergisantes, gobelets, couverts jetables et sachets d’emballage. Prévenez-nous la veille pour que nous préparions votre lot.",en:"Yes, especially for water packs, wines, energy drinks, cups, disposable cutlery and storage pouches. Let us know a day ahead so we can set your bundle aside."}}];

export const UI_COPY = {fr:{navRayons:"Rayons",navCatalog:"Produits",navAbout:"La boutique",navHours:"Horaires",navCta:"Nous contacter",heroLocation:"Marché Massalassi · Adidogomé, Lomé",heroHeadline:"Tout ce qu’il faut pour la maison, au cœur du Marché Massalassi.",heroLead:"Chez PamPam, on passe prendre de l’eau fraîche, du garri ou une bouteille de vin, on dépose un plan à tirer sur calque ou on prend une recharge WiFi — ouvert tous les jours à Adidogomé.",heroPrimaryCta:"Voir les rayons",heroSecondaryCta:"Horaires & adresse",facts:[{label:"Lundi au samedi",value:"07:00 – 21:30",detail:"Ouvert sans interruption"},{label:"Dimanche",value:"09:00 – 21:00",detail:"Toute la journée"},{label:"Paiements",value:"FCFA · Mobile Money",detail:"Espèces, Flooz et Mixx by Yas"},{label:"Repère boutique",value:"Marché Massalassi",detail:"Bokovissimé, Adidogomé · Lomé"}],rayonsKicker:"En boutique",rayonsTitle:"Ce que vous trouvez dans nos rayons.",rayonsSubtitle:"Plusieurs catégories du quotidien, de l’alimentation générale au comptoir impression et papeterie.",viewCategoryItems:"Voir les produits",catalogKicker:"Nos produits",catalogTitle:"Nos produits par catégorie.",catalogAll:"Tout voir",searchPlaceholder:"Chercher un article (garri, vin, plan, thermos...)",searchAria:"Rechercher un produit chez PamPam",clearSearch:"Effacer",emptyTitle:"Aucun article ne correspond à cette recherche.",emptyBody:"Réinitialisez le filtre pour revoir tous les rayons ou appelez-nous au +228 92 17 75 98.",emptyReset:"Afficher tout le répertoire",viewDetails:"Détails",zoomImage:"Agrandir l’image",downloadProduct:"Télécharger la fiche",catalogDisclaimer:"Articles disponibles en boutique selon les formats ou pointures en stock.",aboutKicker:"À Adidogomé",aboutTitle:"Une adresse de quartier pratique, sept jours sur sept.",aboutBody:"Installée au sein du Marché Massalassi à Bokovissimé, PamPam réunit l’alimentation courante, les boissons fraîches, les articles ménagers, les chaussures et les services de papeterie sans détour.",faqKicker:"En pratique",faqTitle:"Questions fréquentes avant de passer.",hoursKicker:"Passer chez PamPam",hoursTitle:"Horaires, adresse et contact direct.",hoursCardTitle:"Horaires d’ouverture",statusOpen:"Ouvert en ce moment",statusClosed:"Actuellement fermé",statusUntil:"Ferme à",statusOpensAt:"Ouvre à",addressTitle:"Adresse à Lomé",copyAddress:"Copier l’adresse",copiedAddress:"Adresse copiée",mapsLink:"Localisation Lomé",phoneTitle:"Téléphone & WhatsApp",whatsappButton:"Écrire sur WhatsApp",formTitle:"Poser une question à PamPam",formSubtitle:"Vérifier la disponibilité d’un article, un format ou un tarif en FCFA avant de passer.",formName:"Nom complet",formNamePh:"Kofi Mensah",formContact:"Téléphone ou e-mail",formContactPh:"+228 90 00 00 00 ou nom@exemple.com",formSubject:"Sujet",formMessage:"Votre message",formMessagePh:"Bonjour, avez-vous des formats de 1,5 L en stock aujourd’hui ?",formSubmit:"Envoyer le message",formSubmitting:"Envoi en cours...",formSentTitle:"Message transmis",formSentNote:"L’équipe PamPam vous répondra rapidement aux heures d’ouverture.",formSendAnother:"Envoyer un autre message",subjects:["Disponibilité d’un produit","Renseignement sur un tarif en FCFA","Tirage de plan & papeterie","Horaires & renseignements"],modalKicker:"Fiche article",modalPriceLabel:"Tarif indicatif",modalClose:"Fermer",modalContactCta:"Demander sur WhatsApp",footerDesc:"Boutique d’alimentation générale, boissons fraîches et services de proximité au cœur du Marché Massalassi à Lomé.",footerColCategories:"Rayons",footerColNav:"Navigation",footerColInfo:"Boutique & Paiement",footerFaq:"Questions fréquentes",footerPayments:"Espèces FCFA · Flooz · Mixx by Yas",footerBackTop:"Haut de page",footerRights:"© 2026 PamPam — Tous droits réservés",themeLight:"Clair",themeDark:"Sombre",themeAria:"Basculer entre le mode clair et le mode sombre",langAria:"Changer la langue entre français et anglais"},en:{navRayons:"Aisles",navCatalog:"Products",navAbout:"The shop",navHours:"Hours",navCta:"Contact us",heroLocation:"Massalassi Market · Adidogomé, Lomé",heroHeadline:"Everyday essentials for home and work, right at Massalassi Market.",heroLead:"Stop by PamPam for chilled water, garri or a bottle of wine, drop off a plan for tracing-paper printing or grab a WiFi top-up — open daily in Adidogomé.",heroPrimaryCta:"Browse aisles",heroSecondaryCta:"Hours & address",facts:[{label:"Monday to Saturday",value:"07:00 – 21:30",detail:"Open all day"},{label:"Sunday",value:"09:00 – 21:00",detail:"Full Sunday hours"},{label:"Payments",value:"FCFA · Mobile Money",detail:"Cash, Flooz & Mixx by Yas"},{label:"Landmark",value:"Massalassi Market",detail:"Bokovissimé, Adidogomé · Lomé"}],rayonsKicker:"In store",rayonsTitle:"What you will find on our shelves.",rayonsSubtitle:"Many everyday departments, from staple groceries to walk-in plan printing and stationery.",viewCategoryItems:"See products",catalogKicker:"Our products",catalogTitle:"Our products by category.",catalogAll:"View all",searchPlaceholder:"Search an item (garri, wine, plans, thermos...)",searchAria:"Search products at PamPam",clearSearch:"Clear",emptyTitle:"No items match your search.",emptyBody:"Reset filters to browse all aisles or call us at +228 92 17 75 98.",emptyReset:"Show full directory",viewDetails:"Details",zoomImage:"Enlarge image",downloadProduct:"Download product sheet",catalogDisclaimer:"Items available in store depending on pack size or shoe sizing in stock.",aboutKicker:"In Adidogomé",aboutTitle:"A practical neighborhood shop, open seven days a week.",aboutBody:"Located inside Massalassi Market in Bokovissimé, PamPam brings together daily groceries, cold drinks, home care, footwear and walk-in printing services under one roof.",faqKicker:"Good to know",faqTitle:"Common questions before your visit.",hoursKicker:"Visit PamPam",hoursTitle:"Opening hours, address and direct contact.",hoursCardTitle:"Opening hours",statusOpen:"Open now",statusClosed:"Currently closed",statusUntil:"Closes at",statusOpensAt:"Opens at",addressTitle:"Lomé address",copyAddress:"Copy address",copiedAddress:"Address copied",mapsLink:"Lomé map",phoneTitle:"Phone & WhatsApp",whatsappButton:"Message on WhatsApp",formTitle:"Send a message to PamPam",formSubtitle:"Check stock availability, bottle sizes or FCFA pricing before stopping by.",formName:"Full name",formNamePh:"Kofi Mensah",formContact:"Phone or email",formContactPh:"+228 90 00 00 00 or name@example.com",formSubject:"Subject",formMessage:"Your message",formMessagePh:"Hello, could you confirm whether 1.5 L packs are available today?",formSubmit:"Send message",formSubmitting:"Sending...",formSentTitle:"Message sent",formSentNote:"The PamPam team will get back to you promptly during opening hours.",formSendAnother:"Send another message",subjects:["Product availability","FCFA pricing inquiry","Plan printing & stationery","Hours & general info"],modalKicker:"Item details",modalPriceLabel:"Indicative price",modalClose:"Close",modalContactCta:"Ask on WhatsApp",footerDesc:"General groceries, chilled drinks and everyday counter services at the heart of Massalassi Market in Lomé.",footerColCategories:"Categories",footerColNav:"Navigation",footerColInfo:"Store & Payment",footerFaq:"FAQ",footerPayments:"Cash FCFA · Flooz · Mixx by Yas",footerBackTop:"Back to top",footerRights:"© 2026 PamPam — All rights reserved",themeLight:"Light",themeDark:"Dark",themeAria:"Toggle between light and dark theme",langAria:"Switch language between French and English"}} as const;
