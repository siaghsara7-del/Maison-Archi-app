import { ImageSourcePropType } from 'react-native';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  duration: string;
  image: ImageSourcePropType;
}

export const SERVICES: ServiceItem[] = [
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
    image: require('../../assets/images/project_penthouse_marais.jpg'),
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
    image: require('../../assets/images/project_villa_azur.jpg'),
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
    image: require('../../assets/images/project_suite_montaigne.jpg'),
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
    image: require('../../assets/images/maison_hero_villa.jpg'),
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
    image: require('../../assets/images/service_design_3d.jpg'),
  },
];
