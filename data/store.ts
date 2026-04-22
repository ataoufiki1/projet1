export type Product = {
  slug: string;
  name: string;
  category: string;
  collectionSlug: string;
  shortDescription: string;
  longDescription: string;
  features: string[];
  dimensions: string;
  materials: string;
  colors: string[];
  roomSuggestion: string;
  installation: string;
  delivery: string;
  returns: string;
  care: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  stock: 'En stock' | 'Stock limité';
  badges: string[];
  images: string[];
};

export const brand = {
  name: 'Maison Auréline',
  logoConcept: 'MAISON AURÉLINE — Luminaire d’intérieur',
  tagline: 'La lumière signature des intérieurs exigeants',
  mission:
    'Concevoir une expérience d’éclairage premium, durable et transparente, pour sublimer chaque pièce avec une lumière juste et apaisante.',
  story:
    'Maison Auréline est née à Lyon autour d’un constat simple : un luminaire ne doit pas seulement être beau, il doit structurer l’ambiance d’un lieu et rassurer lors de l’achat en ligne. Nous éditons une sélection premium au style contemporain européen, avec des fiches produits détaillées, des politiques claires et un accompagnement humain avant et après commande.',
  audience:
    'Propriétaires, architectes d’intérieur et jeunes familles urbaines recherchant un design premium, une transparence commerciale forte et une livraison fiable.',
  tone: 'Élégant, clair, rassurant, précis et jamais agressif.',
  visualDirection:
    'Palette ivoire, noir encre et accents bronze; typographie moderne serif + sans-serif; photographie d’intérieurs lumineux et textures naturelles.',
  trustMessaging:
    'Prix transparents, délais annoncés avant commande, retours simplifiés 30 jours, support client 6j/7, identification marchande complète.'
};

export const collections = [
  { slug: 'suspensions', name: 'Suspensions', description: 'Des pièces sculpturales pour structurer votre plafond.' },
  { slug: 'appliques-murales', name: 'Appliques murales', description: 'Une lumière d’appoint élégante pour couloirs, chambres et séjours.' },
  { slug: 'lampes-a-poser', name: 'Lampes à poser', description: 'Le détail lumineux qui finalise bureau, console ou table de chevet.' },
  { slug: 'lampadaires', name: 'Lampadaires', description: 'Une présence graphique et chaleureuse pour les grands volumes.' },
  { slug: 'plafonniers', name: 'Plafonniers', description: 'Solutions discrètes et premium pour un éclairage homogène.' },
  { slug: 'minimaliste', name: 'Éclairage minimaliste', description: 'Lignes pures, matériaux nobles et ambiance contemporaine.' },
  { slug: 'luxe-moderne', name: 'Luxe moderne', description: 'Finitions premium et présence décorative assumée.' },
  { slug: 'scandinave', name: 'Scandinave', description: 'Douceur, matières naturelles et luminosité équilibrée.' },
  { slug: 'chambre', name: 'Éclairage chambre', description: 'Une lumière enveloppante pour un repos visuel optimal.' },
  { slug: 'salon', name: 'Éclairage salon', description: 'Des luminaires pensés pour la convivialité et la mise en scène.' }
];

export const products: Product[] = [
  {
    slug: 'suspension-elyra-laiton-brosse',
    name: 'Suspension Elyra',
    category: 'Suspensions',
    collectionSlug: 'suspensions',
    shortDescription: 'Suspension en laiton brossé à diffusion douce, idéale au-dessus d’une table.',
    longDescription:
      'La suspension Elyra combine une forme circulaire équilibrée et un diffuseur opalin pour créer un halo maîtrisé. Son dessin contemporain permet une intégration fluide dans les intérieurs premium.',
    features: ['Diffuseur anti-éblouissement', 'Compatibilité LED E27', 'Hauteur réglable'],
    dimensions: 'Ø 62 cm, hauteur pavillon 4 cm, câble 150 cm ajustable',
    materials: 'Laiton brossé, verre opalin',
    colors: ['Laiton', 'Noir mat'],
    roomSuggestion: 'Salle à manger, îlot de cuisine, salon',
    installation: 'Installation plafond standard, notice FR incluse, fixation fournie.',
    delivery: 'Expédition 48/72h en France métropolitaine, suivi e-mail et SMS.',
    returns: 'Retour possible sous 30 jours après réception.',
    care: 'Nettoyer avec un chiffon doux sec, éviter tout abrasif.',
    price: 329,
    compareAtPrice: 389,
    sku: 'MA-SUS-ELY-062-BR',
    stock: 'En stock',
    badges: ['Best-seller', 'Livraison offerte'],
    images: ['/assets/products/elyra-1.svg', '/assets/products/elyra-2.svg']
  },
  {
    slug: 'applique-novera-verre-fume',
    name: 'Applique Novera',
    category: 'Appliques murales',
    collectionSlug: 'appliques-murales',
    shortDescription: 'Applique en verre fumé pour couloir et tête de lit.',
    longDescription: 'Novera diffuse une lumière enveloppante et subtile, parfaite en duo dans les espaces de circulation.',
    features: ['Éclairage indirect', 'Design compact', 'Douille G9 remplaçable'],
    dimensions: 'Largeur 18 cm x hauteur 30 cm',
    materials: 'Acier finition bronze, verre fumé',
    colors: ['Bronze', 'Noir'],
    roomSuggestion: 'Chambre, entrée, couloir',
    installation: 'Pose murale avec gabarit inclus.',
    delivery: 'Livraison 3 à 5 jours ouvrés.',
    returns: 'Retour 30 jours, étiquette de retour fournie sur demande.',
    care: 'Microfibre sèche uniquement.',
    price: 149,
    sku: 'MA-APP-NOV-030-BZ',
    stock: 'En stock',
    badges: ['Nouveau'],
    images: ['/assets/products/novera-1.svg', '/assets/products/novera-2.svg']
  },
  {
    slug: 'lampe-oriane-ceramique',
    name: 'Lampe Oriane',
    category: 'Lampes à poser',
    collectionSlug: 'lampes-a-poser',
    shortDescription: 'Lampe de table en céramique texturée et abat-jour lin.',
    longDescription: 'Oriane apporte une présence décorative tactile et une lumière chaude adaptée aux moments de détente.',
    features: ['Interrupteur textile', 'Ampoule LED incluse', 'Abat-jour premium'],
    dimensions: 'Hauteur 52 cm, base Ø 19 cm',
    materials: 'Céramique artisanale, lin naturel',
    colors: ['Crème', 'Terracotta'],
    roomSuggestion: 'Séjour, chambre, bureau',
    installation: 'Produit prêt à brancher.',
    delivery: 'Expédition protégée double carton.',
    returns: '30 jours, remboursement sous 7 jours ouvrés après réception.',
    care: 'Dépoussiérage régulier du textile.',
    price: 219,
    compareAtPrice: 249,
    sku: 'MA-LAP-ORI-052-CR',
    stock: 'Stock limité',
    badges: ['Édition atelier'],
    images: ['/assets/products/oriane-1.svg', '/assets/products/oriane-2.svg']
  },
  {
    slug: 'lampadaire-selene-arche',
    name: 'Lampadaire Sélène',
    category: 'Lampadaires',
    collectionSlug: 'lampadaires',
    shortDescription: 'Lampadaire arche au style minimaliste, idéal pour coin canapé.',
    longDescription: 'Sélène équilibre la pièce par sa ligne élancée et son flux lumineux orienté.',
    features: ['Bras orientable', 'Variateur intégré', 'Pied lesté anti-bascule'],
    dimensions: 'Hauteur 178 cm, portée 95 cm',
    materials: 'Acier thermolaqué, base marbre',
    colors: ['Noir mat', 'Sable'],
    roomSuggestion: 'Salon, espace lecture',
    installation: 'Montage simple en 10 minutes.',
    delivery: 'Transport soigné sur rendez-vous.',
    returns: 'Retour 30 jours hors dommage d’installation.',
    care: 'Éviter l’humidité sur la base marbre.',
    price: 479,
    sku: 'MA-LPD-SEL-178-NM',
    stock: 'En stock',
    badges: ['Livraison premium'],
    images: ['/assets/products/selene-1.svg', '/assets/products/selene-2.svg']
  },
  {
    slug: 'plafonnier-alto-led',
    name: 'Plafonnier Alto',
    category: 'Plafonniers',
    collectionSlug: 'plafonniers',
    shortDescription: 'Plafonnier LED extra-plat pour espaces contemporains.',
    longDescription: 'Alto fournit un éclairage homogène et performant dans les pièces où la hauteur doit rester dégagée.',
    features: ['LED intégrée 3000K', 'Indice CRI >90', 'Driver silencieux'],
    dimensions: 'Ø 48 cm, épaisseur 3.5 cm',
    materials: 'Aluminium, diffuseur acrylique opale',
    colors: ['Blanc mat', 'Noir'],
    roomSuggestion: 'Entrée, cuisine, bureau',
    installation: 'Branchement direct plafond, schéma inclus.',
    delivery: '48h à 96h selon destination.',
    returns: '30 jours.',
    care: 'Nettoyage chiffon doux.',
    price: 259,
    sku: 'MA-PLA-ALT-048-WH',
    stock: 'En stock',
    badges: ['Performance lumineuse'],
    images: ['/assets/products/alto-1.svg', '/assets/products/alto-2.svg']
  },
  {
    slug: 'suspension-virel-verre-opale',
    name: 'Suspension Virel',
    category: 'Suspensions',
    collectionSlug: 'minimaliste',
    shortDescription: 'Suspension opale minimaliste en trio de globes.',
    longDescription: 'Virel apporte une esthétique aérienne et une diffusion régulière, idéale en alignement au-dessus d’un plan de travail.',
    features: ['Module 3 globes', 'Longueur réglable', 'Compatible variateur'],
    dimensions: 'Longueur 92 cm',
    materials: 'Verre opale, métal noir',
    colors: ['Noir / Opale'],
    roomSuggestion: 'Cuisine ouverte, séjour',
    installation: 'Fixation plafond incluse.',
    delivery: '3 à 6 jours ouvrés.',
    returns: 'Retours 30 jours.',
    care: 'Chiffon antistatique.',
    price: 299,
    sku: 'MA-SUS-VIR-092-NO',
    stock: 'En stock',
    badges: ['Minimaliste'],
    images: ['/assets/products/virel-1.svg', '/assets/products/virel-2.svg']
  },
  {
    slug: 'lampe-nyra-marbre',
    name: 'Lampe Nyra',
    category: 'Lampes à poser',
    collectionSlug: 'luxe-moderne',
    shortDescription: 'Lampe marbre et métal doré, signature luxe moderne.',
    longDescription: 'Nyra marie la noblesse du marbre à un abat-jour texturé pour une ambiance raffinée.',
    features: ['Base marbre naturel', 'Câble textile premium', 'Interrupteur discret'],
    dimensions: 'Hauteur 46 cm',
    materials: 'Marbre, acier doré, textile',
    colors: ['Marbre blanc', 'Marbre noir'],
    roomSuggestion: 'Console d’entrée, bureau, chambre',
    installation: 'Prête à brancher.',
    delivery: '4 à 7 jours ouvrés.',
    returns: 'Retour 30 jours.',
    care: 'Produit d’entretien marbre non acide recommandé.',
    price: 269,
    sku: 'MA-LAP-NYR-046-MB',
    stock: 'En stock',
    badges: ['Luxe moderne'],
    images: ['/assets/products/nyra-1.svg', '/assets/products/nyra-2.svg']
  },
  {
    slug: 'applique-skarn-bois-clair',
    name: 'Applique Skarn',
    category: 'Appliques murales',
    collectionSlug: 'scandinave',
    shortDescription: 'Applique en bois clair au design nordique.',
    longDescription: 'Skarn diffuse une lumière ponctuelle idéale en liseuse ou en éclairage d’appoint chaleureux.',
    features: ['Bras pivotant', 'Bois certifié FSC', 'Ampoule remplaçable'],
    dimensions: 'Profondeur 24 cm',
    materials: 'Chêne clair, acier laqué',
    colors: ['Bois naturel', 'Blanc cassé'],
    roomSuggestion: 'Chambre, espace lecture',
    installation: 'Fixation murale standard.',
    delivery: '2 à 4 jours ouvrés.',
    returns: '30 jours.',
    care: 'Nettoyer au chiffon sec.',
    price: 119,
    sku: 'MA-APP-SKA-024-BC',
    stock: 'En stock',
    badges: ['Éco-matières'],
    images: ['/assets/products/skarn-1.svg', '/assets/products/skarn-2.svg']
  },
  {
    slug: 'suspension-liora-lin',
    name: 'Suspension Liora',
    category: 'Suspensions',
    collectionSlug: 'chambre',
    shortDescription: 'Suspension textile en lin lavé pour ambiance douce.',
    longDescription: 'Liora favorise une lumière tamisée propice à la détente et au confort visuel nocturne.',
    features: ['Textile naturel', 'Lumière diffuse', 'Style apaisant'],
    dimensions: 'Ø 50 cm',
    materials: 'Lin lavé, structure acier',
    colors: ['Sable', 'Ivoire'],
    roomSuggestion: 'Chambre principale, chambre d’amis',
    installation: 'Pavillon plafond inclus.',
    delivery: '3 à 5 jours ouvrés.',
    returns: '30 jours.',
    care: 'Dépoussiérer régulièrement.',
    price: 189,
    sku: 'MA-SUS-LIO-050-SA',
    stock: 'En stock',
    badges: ['Ambiance douce'],
    images: ['/assets/products/liora-1.svg', '/assets/products/liora-2.svg']
  },
  {
    slug: 'lampadaire-cadix-noir',
    name: 'Lampadaire Cadix',
    category: 'Lampadaires',
    collectionSlug: 'salon',
    shortDescription: 'Lampadaire graphique double source pour salon.',
    longDescription: 'Cadix permet de superposer lumière d’ambiance et lumière de lecture grâce à ses deux points lumineux indépendants.',
    features: ['Double interrupteur', 'Compatibilité LED', 'Silhouette fine'],
    dimensions: 'Hauteur 182 cm',
    materials: 'Aluminium noir satiné',
    colors: ['Noir satiné'],
    roomSuggestion: 'Salon, bibliothèque',
    installation: 'Assemblage rapide sans outil spécifique.',
    delivery: 'Livraison sous 5 jours ouvrés.',
    returns: 'Retour 30 jours.',
    care: 'Chiffon microfibre.',
    price: 359,
    sku: 'MA-LPD-CAD-182-BK',
    stock: 'Stock limité',
    badges: ['Salon bestseller'],
    images: ['/assets/products/cadix-1.svg', '/assets/products/cadix-2.svg']
  },
  {
    slug: 'plafonnier-veran-or-brosse',
    name: 'Plafonnier Veran',
    category: 'Plafonniers',
    collectionSlug: 'luxe-moderne',
    shortDescription: 'Plafonnier décoratif finition or brossé.',
    longDescription: 'Veran est pensé pour devenir un point focal élégant dans une pièce de réception.',
    features: ['Finition premium', 'Diffusion 360°', 'Structure durable'],
    dimensions: 'Ø 60 cm',
    materials: 'Aluminium doré, verre opalin',
    colors: ['Or brossé'],
    roomSuggestion: 'Salle à manger, salon',
    installation: 'Recommandé avec un électricien certifié.',
    delivery: '5 à 8 jours ouvrés.',
    returns: '30 jours.',
    care: 'Chiffon doux non abrasif.',
    price: 549,
    compareAtPrice: 629,
    sku: 'MA-PLA-VER-060-OR',
    stock: 'En stock',
    badges: ['Pièce signature'],
    images: ['/assets/products/veran-1.svg', '/assets/products/veran-2.svg']
  },
  {
    slug: 'lampe-a-poser-evran',
    name: 'Lampe Evran',
    category: 'Lampes à poser',
    collectionSlug: 'minimaliste',
    shortDescription: 'Lampe cylindrique minimaliste à lumière chaude.',
    longDescription: 'Evran s’intègre dans tous les styles d’intérieur grâce à son dessin pur et sa teinte neutre.',
    features: ['Format compact', 'LED fournie', 'Consommation maîtrisée'],
    dimensions: 'Hauteur 34 cm',
    materials: 'Aluminium, diffuseur opale',
    colors: ['Blanc', 'Noir'],
    roomSuggestion: 'Table de chevet, bureau',
    installation: 'Branchement secteur standard.',
    delivery: '2 à 4 jours ouvrés.',
    returns: '30 jours.',
    care: 'Nettoyage sec.',
    price: 99,
    sku: 'MA-LAP-EVR-034-WH',
    stock: 'En stock',
    badges: ['Petit prix premium'],
    images: ['/assets/products/evran-1.svg', '/assets/products/evran-2.svg']
  }
];

export const faqs = [
  {
    q: 'Les délais de livraison sont-ils garantis ?',
    a: 'Nos délais sont estimatifs et affichés avant achat. En cas d’imprévu logistique, notre service client vous informe immédiatement avec une solution.'
  },
  {
    q: 'Puis-je retourner un luminaire déjà monté ?',
    a: 'Oui, sous 30 jours après réception, tant que le produit est retourné complet et protégé, avec ses accessoires.'
  },
  {
    q: 'Proposez-vous une assistance avant achat ?',
    a: 'Oui, nos conseillers vous répondent par e-mail ou téléphone pour valider dimensions, rendu lumineux et compatibilité pièce.'
  }
];

export const trustBullets = [
  'Paiement sécurisé (SSL) et partenaires reconnus',
  'Retours 30 jours, procédure claire et documentée',
  'Support client 6j/7 avec réponse sous 24h',
  'Informations légales, conditions et politiques accessibles en permanence'
];
