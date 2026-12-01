export const IMAGES = {
  logo: '/assets/aistudio/logo_oreginal_de_d_coration-removebg-preview_5918be91.png',
  heroVilla: '/src/assets/images/maison_hero_villa_1796139742522.jpg',
  penthouseMarais: '/src/assets/images/project_penthouse_marais_1796139742299.jpg',
  villaAzur: '/src/assets/images/project_villa_azur_1796139743178.jpg',
  suiteMontaigne: '/src/assets/images/project_suite_montaigne_1796139742289.jpg',
  design3d: '/src/assets/images/service_design_3d_1796139743372.jpg',
  atelierStudio: '/src/assets/images/atelier_portrait_studio_1796139745038.jpg',
};

export interface ServiceWeb {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  duration: string;
  image: string;
}

export const SERVICES: ServiceWeb[] = [
  {
    id: 'amenagement',
    index: '01',
    title: 'Aménagement',
    subtitle: 'Restructuration spatiale & circulation',
    description:
      "Nous repensons l'organisation complète des volumes intérieurs pour révéler la lumière naturelle, fluidifier les usages et sublimer chaque mètre carré.",
    deliverables: [
      'Relevé laser et audit structurel complet',
      'Plans de cloisonnement et optimisation des flux',
      'Dossier de consultation des entreprises (DCE)',
      'Suivi architectural hebdomadaire sur site',
    ],
    duration: '6 à 14 semaines',
    image: IMAGES.penthouseMarais,
  },
  {
    id: 'construction',
    index: '02',
    title: 'Construction',
    subtitle: 'Maîtrise d’œuvre & gros œuvre architectural',
    description:
      'De la villa contemporaine à la réhabilitation lourde, notre bureau pilote chaque corps d’état avec une exigence rigoureuse de précision et de pérennité.',
    deliverables: [
      'Études techniques, permis et ingénierie béton/bois',
      'Sélection d’artisans compagnons et pilotage OPC',
      'Contrôle qualité des matériaux et finitions nobles',
      'Réception clé en main avec garanties décennales',
    ],
    duration: '6 à 18 mois',
    image: IMAGES.villaAzur,
  },
  {
    id: 'ameublement',
    index: '03',
    title: 'Ameublement',
    subtitle: 'Menuiserie sur mesure & pièces d’édition',
    description:
      'Création de bibliothèques architecturales, cuisines monolithiques et sélection exclusive de mobilier issu des plus belles maisons européennes.',
    deliverables: [
      'Dessin technique d’agencement et ébénisterie fine',
      'Sourcing de pièces iconiques et éditions limitées',
      'Curation des essences de bois, pierres et laiton',
      'Installation et réglage complet in situ',
    ],
    duration: '4 à 10 semaines',
    image: IMAGES.suiteMontaigne,
  },
  {
    id: 'decoration',
    index: '04',
    title: 'Décoration',
    subtitle: 'Matières nobles, lumière & mise en scène',
    description:
      'Orchestration chromatique, textiles précieux, luminaires sculpturaux et œuvres d’art pour insuffler une atmosphère singulière et intemporelle.',
    deliverables: [
      'Cahier d’ambiance, palettes textiles et revêtements',
      'Scénographie lumineuse architecturale et décorative',
      'Confection sur mesure de rideaux et tapisseries',
      'Curation artistique et stylisme final de l’espace',
    ],
    duration: '3 à 8 semaines',
    image: IMAGES.heroVilla,
  },
  {
    id: 'design-3d',
    index: '05',
    title: 'Design 3D',
    subtitle: 'Visualisation photoréaliste & jumeau immersif',
    description:
      'Modélisation tridimensionnelle haute fidélité et simulations d’éclairage naturel permettant de ressentir et valider chaque détail avant le premier coup de pinceau.',
    deliverables: [
      'Modélisation BIM & architecture intérieure détaillée',
      'Rendus photoréalistes 4K jour / nuit / dorure',
      'Visite virtuelle immersive et étude d’ensoleillement',
      'Fiches matériaux et échantillonnage physique associé',
    ],
    duration: '2 à 4 semaines',
    image: IMAGES.design3d,
  },
];

export type ProjectCategory =
  | 'Tous'
  | 'Aménagement'
  | 'Construction'
  | 'Décoration'
  | 'Design 3D';

export interface ProjectWeb {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Tous'>;
  location: string;
  year: string;
  surface: string;
  duration: string;
  summary: string;
  story: string;
  materials: string[];
  coverImage: string;
  gallery: string[];
}

export const PROJECTS: ProjectWeb[] = [
  {
    id: 'villa-cap-ferrat',
    title: 'Villa Horizon d’Or',
    category: 'Construction',
    location: 'Cap-Ferrat',
    year: '2026',
    surface: '480 m²',
    duration: '14 mois',
    summary:
      'Architecture contemporaine face à la Méditerranée mêlant travertin brut, cèdre et laiton brossé.',
    story:
      "Conçue comme un belvédère minéral ouvert sur la mer, la Villa Horizon d'Or efface la frontière entre dedans et dehors grâce à des baies vitrées coulissantes toute hauteur. Le salon principal associe un travertin romain non rebouché à des assises en velours bleu nuit et des luminaires suspendus en laiton massif.",
    materials: ['Travertin romain', 'Chêne fumé', 'Laiton brossé', 'Velours bleu nuit'],
    coverImage: IMAGES.heroVilla,
    gallery: [IMAGES.heroVilla, IMAGES.villaAzur, IMAGES.design3d],
  },
  {
    id: 'penthouse-marais',
    title: 'Penthouse Saint-Germain',
    category: 'Aménagement',
    location: 'Paris VIIe',
    year: '2025',
    surface: '235 m²',
    duration: '7 mois',
    summary:
      'Réhabilitation d’un appartement haussmannien : boiseries bleu profond, parquet Point de Hongrie et courbes bouclées.',
    story:
      'Dans cet appartement du VIIe arrondissement, nous avons restauré les corniches d’époque tout en créant une enveloppe contemporaine autour de boiseries laquées bleu nuit. La lumière zénithale vient caresser des canapés sculpturaux en laine bouclée crème et une cheminée en marbre sculpté.',
    materials: ['Chêne Point de Hongrie', 'Laque bleu nuit', 'Laine bouclée', 'Marbre Arabescato'],
    coverImage: IMAGES.penthouseMarais,
    gallery: [IMAGES.penthouseMarais, IMAGES.suiteMontaigne, IMAGES.atelierStudio],
  },
  {
    id: 'bastide-azur',
    title: 'Domaine des Roches Blanches',
    category: 'Construction',
    location: 'Cassis',
    year: '2025',
    surface: '560 m²',
    duration: '16 mois',
    summary:
      'Villa en pierre calcaire blanche et bassin à débordement suspendu au-dessus des calanques.',
    story:
      "Érigée en restanques sur un promontoire rocheux, cette résidence privilégie les porte-à-faux en pierre de Bourgogne et les sous-faces en red cedar. À la tombée du jour, l'éclairage indirect doré révèle la géométrie pure des volumes face au bleu profond du crépuscule.",
    materials: ['Pierre calcaire', 'Cèdre rouge', 'Verre extra-clair', 'Bronze patiné'],
    coverImage: IMAGES.villaAzur,
    gallery: [IMAGES.villaAzur, IMAGES.heroVilla, IMAGES.design3d],
  },
  {
    id: 'suite-montaigne',
    title: 'Suite Avenue Montaigne',
    category: 'Décoration',
    location: 'Paris VIIIe',
    year: '2026',
    surface: '140 m²',
    duration: '4 mois',
    summary:
      'Sanctuaire nocturne en travertin cannelé, noyer d’Amérique, lin lavé et appliques architecturales dorées.',
    story:
      'Pensée comme une suite d’hôtel particulier, cette chambre parentale met à l’honneur une tête de lit monumentale en travertin ciselé, encadrée par une menuiserie en noyer teinté et des façades bleu nuit mates. Le lin naturel adoucit l’ensemble dans une palette apaisante.',
    materials: ['Travertin cannelé', 'Noyer d’Amérique', 'Lin lavé belge', 'Laiton satiné'],
    coverImage: IMAGES.suiteMontaigne,
    gallery: [IMAGES.suiteMontaigne, IMAGES.penthouseMarais, IMAGES.heroVilla],
  },
  {
    id: 'concept-pavillon-3d',
    title: 'Pavillon Lumière 3D',
    category: 'Design 3D',
    location: 'Annecy',
    year: '2026',
    surface: '320 m²',
    duration: '3 mois',
    summary:
      'Maquette architecturale, matériauthèque tactile et jumeau numérique photoréaliste avant construction.',
    story:
      'Pour accompagner la maîtrise d’ouvrage dans ses choix esthétiques, MAISON ARCHI a réalisé une maquette physique bois et pierre complétée par des rendus 3D haute précision et une planche matériaux associant travertin, velours marine et quincaillerie en laiton massif.',
    materials: ['Chêne clair', 'Travertin brossé', 'Laiton massif', 'Velours marine'],
    coverImage: IMAGES.design3d,
    gallery: [IMAGES.design3d, IMAGES.atelierStudio, IMAGES.heroVilla],
  },
];

export const STUDIO_INFO = {
  brand: 'MAISON ARCHI',
  tagline: 'Architecture d’Intérieur · Maîtrise d’Œuvre · Design 3D',
  foundedYear: '2016',
  city: 'Casablanca, Maroc',
  address: '10Av, 2Mars, Casablanca 20490',
  phoneDisplay: '+212 661 105 004',
  phoneHref: 'tel:+212661105004',
  whatsappNumber: '212661105004',
  whatsappDisplay: '+212 661 105 004',
  email: 'maisonarchi26@gmail.com',
  emailHref: 'mailto:maisonarchi26@gmail.com',
  hours: 'Lundi – Vendredi · 09h30 – 19h00 (sur rendez-vous)',
  metrics: [
    { value: '120+', label: 'Projets livrés' },
    { value: '10 ans', label: 'Savoir-faire' },
    { value: '18', label: 'Artisans partenaires' },
  ],
  pillars: [
    {
      index: '01',
      title: 'Justesse des proportions',
      text: 'Chaque projet débute par une lecture rigoureuse de la lumière, des axes visuels et de la géométrie du bâti existant.',
    },
    {
      index: '02',
      title: 'Matières pérennes',
      text: 'Nous privilégions les pierres naturelles, les bois massifs européens, le laiton non verni et les textiles durables.',
    },
    {
      index: '03',
      title: 'Exécution clé en main',
      text: 'De l’esquisse 3D à la remise des clés, un interlocuteur unique coordonne l’ensemble des corps d’état.',
    },
  ],
};
