import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { FadeInView } from '../components/FadeInView';
import { GoldButton } from '../components/GoldButton';
import { HeaderBrand } from '../components/HeaderBrand';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { STUDIO_INFO } from '../data/studio';
import { COLORS, FONTS, RADII, SPACING } from '../theme/theme';
import { MainTabParamList, RootStackParamList } from '../types/navigation';

type HomeNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Accueil'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeNavProp>();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.headerRow}>
          <HeaderBrand subtitle="Casablanca · 2 Mars" />
          <Pressable
            onPress={() => navigation.navigate('Contact')}
            style={styles.contactIconButton}
            accessibilityLabel="Contacter l'atelier"
          >
            <Ionicons name="chatbubble-ellipses-outline" size={20} color={COLORS.navy} />
          </Pressable>
        </View>

        <FadeInView delay={60}>
          <View style={styles.heroCard}>
            <Image
              source={require('../../assets/images/maison_hero_villa.jpg')}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['rgba(17,21,39,0.12)', 'rgba(17,21,39,0.88)']}
              style={styles.heroScrim}
            />
            <View style={styles.heroOverlay}>
              <Text style={styles.heroKicker}>
                Architecture · Sur-mesure · Design 3D
              </Text>
              <Text style={styles.heroTitle}>
                Sculpter l’espace, révéler la lumière
              </Text>
              <Text style={styles.heroLead}>
                De l’esquisse 3D à la maîtrise d’œuvre complète, nous façonnons des lieux intemporels.
              </Text>
              <View style={styles.heroActions}>
                <GoldButton
                  label="Découvrir nos projets"
                  onPress={() => navigation.navigate('Projets')}
                  variant="gold"
                  iconName="compass-outline"
                />
              </View>
            </View>
          </View>
        </FadeInView>

        <FadeInView delay={140}>
          <View style={styles.metricsRow}>
            {STUDIO_INFO.metrics.map((item) => (
              <View key={item.label} style={styles.metricCell}>
                <Text style={styles.metricValue}>{item.value}</Text>
                <Text style={styles.metricLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </FadeInView>

        <FadeInView delay={220}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Nos cinq expertises</Text>
              <Text style={styles.sectionSubtitle}>
                Un accompagnement architectural intégral
              </Text>
            </View>
            <Pressable
              onPress={() => navigation.navigate('Services')}
              style={styles.seeAllButton}
            >
              <Text style={styles.seeAllText}>Tout voir</Text>
              <Ionicons name="chevron-forward" size={14} color={COLORS.gold} />
            </Pressable>
          </View>

          <View style={styles.servicesList}>
            {SERVICES.map((service) => (
              <Pressable
                key={service.id}
                onPress={() => navigation.navigate('Services')}
                style={({ pressed }) => [
                  styles.serviceRow,
                  pressed && { backgroundColor: COLORS.beige },
                ]}
              >
                <Text style={styles.serviceIndex}>{service.index}</Text>
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceName}>{service.title}</Text>
                  <Text style={styles.serviceSub} numberOfLines={1}>
                    {service.subtitle}
                  </Text>
                </View>
                <Ionicons name="arrow-forward" size={16} color={COLORS.gold} />
              </Pressable>
            ))}
          </View>
        </FadeInView>

        <FadeInView delay={300}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Réalisations choisies</Text>
              <Text style={styles.sectionSubtitle}>
                Résidences privées & appartements d’exception
              </Text>
            </View>
            <Pressable
              onPress={() => navigation.navigate('Projets')}
              style={styles.seeAllButton}
            >
              <Text style={styles.seeAllText}>Galerie</Text>
              <Ionicons name="chevron-forward" size={14} color={COLORS.gold} />
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalCarousel}
          >
            {PROJECTS.slice(0, 4).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                compact
                onPress={() =>
                  navigation.navigate('ProjectDetail', { projectId: project.id })
                }
              />
            ))}
          </ScrollView>
        </FadeInView>

        <FadeInView delay={360}>
          <View style={styles.navyBanner}>
            <Text style={styles.navyKicker}>Consultation privée</Text>
            <Text style={styles.navyTitle}>
              Un projet d’aménagement ou de construction ?
            </Text>
            <Text style={styles.navyCopy}>
              Rencontrez nos architectes au 10Av, 2Mars à Casablanca pour une première étude de faisabilité.
            </Text>
            <GoldButton
              label="Prendre rendez-vous"
              onPress={() => navigation.navigate('Contact')}
              variant="gold"
              iconName="calendar-outline"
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
    paddingBottom: 32,
  },
  headerRow: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contactIconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    marginHorizontal: SPACING.lg,
    height: 410,
    borderRadius: RADII.xl,
    overflow: 'hidden',
    backgroundColor: COLORS.navy,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroScrim: {
    ...StyleSheet.absoluteFillObject,
  },
  heroOverlay: {
    position: 'absolute',
    left: SPACING.lg,
    right: SPACING.lg,
    bottom: SPACING.lg,
  },
  heroKicker: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    color: COLORS.goldLight,
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  heroTitle: {
    fontFamily: FONTS.displayBold,
    fontSize: 32,
    lineHeight: 36,
    color: COLORS.white,
    marginBottom: 10,
  },
  heroLead: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: COLORS.beige,
    marginBottom: 18,
  },
  heroActions: {
    flexDirection: 'row',
  },
  metricsRow: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
  },
  metricCell: {
    flex: 1,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
  },
  metricValue: {
    fontFamily: FONTS.displayBold,
    fontSize: 22,
    color: COLORS.navy,
  },
  metricLabel: {
    fontFamily: FONTS.sansRegular,
    fontSize: 11.5,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  sectionHeader: {
    marginTop: SPACING.xl,
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontFamily: FONTS.displaySemiBold,
    fontSize: 26,
    color: COLORS.navy,
  },
  sectionSubtitle: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 2,
  },
  seeAllText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    color: COLORS.gold,
  },
  servicesList: {
    marginHorizontal: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  serviceIndex: {
    fontFamily: FONTS.displayBold,
    fontSize: 18,
    color: COLORS.gold,
    width: 34,
  },
  serviceInfo: {
    flex: 1,
    marginRight: 10,
  },
  serviceName: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 15,
    color: COLORS.navy,
  },
  serviceSub: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  horizontalCarousel: {
    paddingLeft: SPACING.lg,
    paddingRight: SPACING.sm,
  },
  navyBanner: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    backgroundColor: COLORS.navy,
    borderRadius: RADII.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
  },
  navyKicker: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    color: COLORS.goldLight,
    marginBottom: 6,
  },
  navyTitle: {
    fontFamily: FONTS.displaySemiBold,
    fontSize: 26,
    lineHeight: 30,
    color: COLORS.white,
    marginBottom: 10,
  },
  navyCopy: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: COLORS.beige,
    marginBottom: 18,
  },
});
