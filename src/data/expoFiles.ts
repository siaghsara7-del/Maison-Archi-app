import appTsx from '../../mobile-expo/App.tsx?raw';
import packageJson from '../../mobile-expo/package.json?raw';
import appJson from '../../mobile-expo/app.json?raw';
import easJson from '../../mobile-expo/eas.json?raw';
import themeTs from '../../mobile-expo/src/theme/theme.ts?raw';
import navigatorTsx from '../../mobile-expo/src/navigation/AppNavigator.tsx?raw';
import homeScreenTsx from '../../mobile-expo/src/screens/HomeScreen.tsx?raw';
import aboutScreenTsx from '../../mobile-expo/src/screens/AboutScreen.tsx?raw';
import servicesScreenTsx from '../../mobile-expo/src/screens/ServicesScreen.tsx?raw';
import projectsScreenTsx from '../../mobile-expo/src/screens/ProjectsScreen.tsx?raw';
import projectDetailScreenTsx from '../../mobile-expo/src/screens/ProjectDetailScreen.tsx?raw';
import contactScreenTsx from '../../mobile-expo/src/screens/ContactScreen.tsx?raw';
import projectCardTsx from '../../mobile-expo/src/components/ProjectCard.tsx?raw';
import fadeInViewTsx from '../../mobile-expo/src/components/FadeInView.tsx?raw';
import headerBrandTsx from '../../mobile-expo/src/components/HeaderBrand.tsx?raw';
import studioTs from '../../mobile-expo/src/data/studio.ts?raw';
import readmeMd from '../../mobile-expo/README.md?raw';

export interface ExpoSourceFile {
  path: string;
  group: 'Configuration' | 'Navigation & Thème' | 'Écrans' | 'Composants';
  language: string;
  content: string;
}

export const EXPO_SOURCE_FILES: ExpoSourceFile[] = [
  {
    path: 'mobile-expo/App.tsx',
    group: 'Configuration',
    language: 'tsx',
    content: appTsx,
  },
  {
    path: 'mobile-expo/package.json',
    group: 'Configuration',
    language: 'json',
    content: packageJson,
  },
  {
    path: 'mobile-expo/app.json',
    group: 'Configuration',
    language: 'json',
    content: appJson,
  },
  {
    path: 'mobile-expo/eas.json',
    group: 'Configuration',
    language: 'json',
    content: easJson,
  },
  {
    path: 'mobile-expo/README.md',
    group: 'Configuration',
    language: 'markdown',
    content: readmeMd,
  },
  {
    path: 'mobile-expo/src/theme/theme.ts',
    group: 'Navigation & Thème',
    language: 'ts',
    content: themeTs,
  },
  {
    path: 'mobile-expo/src/navigation/AppNavigator.tsx',
    group: 'Navigation & Thème',
    language: 'tsx',
    content: navigatorTsx,
  },
  {
    path: 'mobile-expo/src/screens/HomeScreen.tsx',
    group: 'Écrans',
    language: 'tsx',
    content: homeScreenTsx,
  },
  {
    path: 'mobile-expo/src/screens/AboutScreen.tsx',
    group: 'Écrans',
    language: 'tsx',
    content: aboutScreenTsx,
  },
  {
    path: 'mobile-expo/src/screens/ServicesScreen.tsx',
    group: 'Écrans',
    language: 'tsx',
    content: servicesScreenTsx,
  },
  {
    path: 'mobile-expo/src/screens/ProjectsScreen.tsx',
    group: 'Écrans',
    language: 'tsx',
    content: projectsScreenTsx,
  },
  {
    path: 'mobile-expo/src/screens/ProjectDetailScreen.tsx',
    group: 'Écrans',
    language: 'tsx',
    content: projectDetailScreenTsx,
  },
  {
    path: 'mobile-expo/src/screens/ContactScreen.tsx',
    group: 'Écrans',
    language: 'tsx',
    content: contactScreenTsx,
  },
  {
    path: 'mobile-expo/src/data/studio.ts',
    group: 'Navigation & Thème',
    language: 'ts',
    content: studioTs,
  },
  {
    path: 'mobile-expo/src/components/HeaderBrand.tsx',
    group: 'Composants',
    language: 'tsx',
    content: headerBrandTsx,
  },
  {
    path: 'mobile-expo/src/components/ProjectCard.tsx',
    group: 'Composants',
    language: 'tsx',
    content: projectCardTsx,
  },
  {
    path: 'mobile-expo/src/components/FadeInView.tsx',
    group: 'Composants',
    language: 'tsx',
    content: fadeInViewTsx,
  },
];
