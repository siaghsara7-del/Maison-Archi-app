# MAISON ARCHI — Application Mobile Android (React Native & Expo)

Application mobile professionnelle d'architecture d'intérieur, construction et design 3D pour **MAISON ARCHI**, compatible Android (Expo SDK 52).

## Fonctionnalités incluses

- **Accueil** : Identité visuelle MAISON ARCHI, héro éditorial, chiffres clés, aperçu des 5 services et carrousel des réalisations.
- **À Propos** : Histoire du studio, philosophie en 3 piliers, portrait de l'atelier parisien et prise de rendez-vous.
- **Services** : *Aménagement*, *Construction*, *Ameublement*, *Décoration* et *Design 3D* avec livrables détaillés et délais indicatifs.
- **Projets** : Galerie filtrable par discipline avec fiches détaillées (`ProjectDetailScreen`), galerie photo interactive, matériaux et parti pris architectural.
- **Contact** : Appel téléphonique direct (`tel:`), messagerie WhatsApp (`https://wa.me/`), itinéraire GPS (`geo:`), réseaux sociaux et formulaire d'étude.

## Installation locale

1. Placez-vous dans le dossier du projet mobile :
   ```bash
   cd mobile-expo
   ```
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Lancez le serveur Expo :
   ```bash
   npx expo start
   ```
4. Scannez le QR code avec l'application **Expo Go** sur Android, ou appuyez sur `a` pour lancer sur un émulateur Android.

## Générer un APK installable sur Android (Expo EAS Build)

Le fichier `eas.json` est déjà configuré avec un profil `preview` qui génère un fichier `.apk` directement installable sur Android.

1. Installez l'outil EAS CLI globalement :
   ```bash
   npm install -g eas-cli
   ```
2. Connectez-vous à votre compte Expo (gratuit sur expo.dev) :
   ```bash
   eas login
   ```
3. Initialisez la liaison EAS du projet (une seule fois) :
   ```bash
   eas build:configure
   ```
4. Lancez la compilation cloud de l'APK Android :
   ```bash
   eas build -p android --profile preview
   ```
5. Une fois la compilation terminée, EAS affiche un lien direct et un QR code pour télécharger le fichier `.apk` et l'installer sur n'importe quel smartphone Android.

> Pour publier sur le Google Play Store (format `.aab`), utilisez :
> `eas build -p android --profile production`
