import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { FadeInView } from '../components/FadeInView';
import { GoldButton } from '../components/GoldButton';
import { STUDIO_INFO } from '../data/studio';
import { COLORS, FONTS, RADII, SPACING } from '../theme/theme';
import { MainTabParamList } from '../types/navigation';

export const AboutScreen: React.FC = () => {
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <FadeInView delay={40}>
          <View style={styles.header}>
            <View style={styles.logoCard}>
              <Image
                source={require('../../assets/images/maison_archi_logo.png')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.kicker}>À propos de la maison</Text>
            <Text style={styles.pageTitle}>
              Une écriture architecturale sobre, lumineuse et pérenne
            </Text>
          </View>
        </FadeInView>

        <FadeInView delay={110}>
          <View style={styles.studioImageCard}>
            <Image
              source={require('../../assets/images/atelier_portrait_studio.jpg')}
              style={styles.studioImage}
              resizeMode="cover"
            />
            <View style={styles.captionBar}>
              <Text style={styles.captionText}>
                Atelier de Casablanca · {STUDIO_INFO.address}
              </Text>
            </View>
          </View>
        </FadeInView>

        <FadeInView delay={170}>
          <View style={styles.editorialBlock}>
            <Text style={styles.paragraph}>
              Implantée à Casablanca au cœur du quartier 2 Mars, MAISON ARCHI réunit architectes, ingénieurs structure et décorateurs d’intérieur autour d’une ambition commune : concevoir des espaces de vie d’une rare justesse.
            </Text>
            <Text style={[styles.paragraph, { marginTop: 14 }]}>
              Chaque résidence est abordée comme une pièce unique. Nous dessinons l’ensemble des agencements sur mesure, sélectionnons les pierres en carrière et assurons une maîtrise d’œuvre intégrale jusqu’à la dernière touche décorative.
            </Text>
          </View>
        </FadeInView>

        <FadeInView delay={230}>
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeading}>Nos trois principes</Text>
            {STUDIO_INFO.pillars.map((pillar) => (
              <View key={pillar.index} style={styles.pillarCard}>
                <Text style={styles.pillarIndex}>{pillar.index}</Text>
                <View style={styles.pillarBody}>
                  <Text style={styles.pillarTitle}>{pillar.title}</Text>
                  <Text style={styles.pillarText}>{pillar.text}</Text>
                </View>
              </View>
            ))}
          </View>
        </FadeInView>

        <FadeInView delay={290}>
          <View style={styles.quotePanel}>
            <Text style={styles.quoteText}>
              « Le véritable luxe architectural réside dans le silence des proportions, la vérité des matières et la douceur de la lumière. »
            </Text>
            <Text style={styles.quoteAuthor}>
              Claire Delacroix & Henri Beaumont · Fondateurs
            </Text>
            <GoldButton
              label="Visiter l’atelier sur rendez-vous"
              onPress={() => navigation.navigate('Contact')}
              variant="gold"
              iconName="location-outline"
              style={{ marginTop: 18 }}
            />
          </View>
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.ivory,
  },
  scrollContent: {
    paddingBottom: 36,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
  },
  logoCard: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.white,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
  },
  logoImage: {
    width: 112,
    height: 54,
  },
  kicker: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    color: COLORS.gold,
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  pageTitle: {
    fontFamily: FONTS.displayBold,
    fontSize: 30,
    lineHeight: 34,
    color: COLORS.navy,
  },
  studioImageCard: {
    marginHorizontal: SPACING.lg,
    borderRadius: RADII.xl,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  studioImage: {
    width: '100%',
    height: 230,
  },
  captionBar: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
  },
  captionText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12.5,
    color: COLORS.inkMuted,
  },
  editorialBlock: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
  },
  paragraph: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14.5,
    lineHeight: 23,
    color: COLORS.ink,
  },
  sectionBlock: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
  },
  sectionHeading: {
    fontFamily: FONTS.displaySemiBold,
    fontSize: 24,
    color: COLORS.navy,
    marginBottom: SPACING.md,
  },
  pillarCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },
  pillarIndex: {
    fontFamily: FONTS.displayBold,
    fontSize: 22,
    color: COLORS.gold,
    width: 36,
  },
  pillarBody: {
    flex: 1,
  },
  pillarTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 15,
    color: COLORS.navy,
    marginBottom: 4,
  },
  pillarText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: COLORS.inkMuted,
  },
  quotePanel: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    backgroundColor: COLORS.navy,
    borderRadius: RADII.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
  },
  quoteText: {
    fontFamily: FONTS.displayRegular,
    fontSize: 21,
    lineHeight: 28,
    color: COLORS.white,
    fontStyle: 'italic',
  },
  quoteAuthor: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    color: COLORS.goldLight,
    marginTop: 12,
  },
});
