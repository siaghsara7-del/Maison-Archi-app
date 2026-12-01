import { ImageSourcePropType } from 'react-native';

export type ProjectCategory =
  | 'Tous'
  | 'Aménagement'
  | 'Construction'
  | 'Décoration'
  | 'Design 3D';

export interface ProjectItem {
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
  coverImage: ImageSourcePropType;
  gallery: ImageSourcePropType[];
}

export const PROJECTS: ProjectItem[] = [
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
    coverImage: require('../../assets/images/maison_hero_villa.jpg'),
    gallery: [
      require('../../assets/images/maison_hero_villa.jpg'),
      require('../../assets/images/project_villa_azur.jpg'),
      require('../../assets/images/service_design_3d.jpg'),
    ],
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
    coverImage: require('../../assets/images/project_penthouse_marais.jpg'),
    gallery: [
      require('../../assets/images/project_penthouse_marais.jpg'),
      require('../../assets/images/project_suite_montaigne.jpg'),
      require('../../assets/images/atelier_portrait_studio.jpg'),
    ],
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
    coverImage: require('../../assets/images/project_villa_azur.jpg'),
    gallery: [
      require('../../assets/images/project_villa_azur.jpg'),
      require('../../assets/images/maison_hero_villa.jpg'),
      require('../../assets/images/service_design_3d.jpg'),
    ],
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
    coverImage: require('../../assets/images/project_suite_montaigne.jpg'),
    gallery: [
      require('../../assets/images/project_suite_montaigne.jpg'),
      require('../../assets/images/project_penthouse_marais.jpg'),
      require('../../assets/images/maison_hero_villa.jpg'),
    ],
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
    coverImage: require('../../assets/images/service_design_3d.jpg'),
    gallery: [
      require('../../assets/images/service_design_3d.jpg'),
      require('../../assets/images/atelier_portrait_studio.jpg'),
      require('../../assets/images/maison_hero_villa.jpg'),
    ],
  },
];
