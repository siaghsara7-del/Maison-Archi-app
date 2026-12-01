import React, { useState } from 'react';
import {
  Image,
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { FadeInView } from '../components/FadeInView';
import { GoldButton } from '../components/GoldButton';
import { SERVICES } from '../data/services';
import { COLORS, FONTS, RADII, SPACING } from '../theme/theme';
import { MainTabParamList } from '../types/navigation';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const ServicesScreen: React.FC = () => {
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const [expandedId, setExpandedId] = useState<string>(SERVICES[0].id);

  const toggleService = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <FadeInView delay={40}>
          <View style={styles.header}>
            <Text style={styles.kicker}>Savoir-faire intégral</Text>
            <Text style={styles.pageTitle}>Nos Services</Text>
            <Text style={styles.lead}>
              Cinq disciplines complémentaires réunies au sein d’un même bureau d’architecture et de design.
            </Text>
          </View>
        </FadeInView>

        <View style={styles.list}>
          {SERVICES.map((service, idx) => {
            const isExpanded = expandedId === service.id;
            return (
              <FadeInView key={service.id} delay={80 + idx * 50}>
                <View style={styles.card}>
                  <Pressable
                    onPress={() => toggleService(service.id)}
                    style={styles.cardHeader}
                    accessibilityRole="button"
                    accessibilityState={{ expanded: isExpanded }}
                  >
                    <View style={styles.indexBadge}>
                      <Text style={styles.indexText}>{service.index}</Text>
                    </View>
                    <View style={styles.titleWrap}>
                      <Text style={styles.cardTitle}>{service.title}</Text>
                      <Text style={styles.cardSubtitle}>{service.subtitle}</Text>
                    </View>
                    <Ionicons
                      name={isExpanded ? 'chevron-up' : 'chevron-down'}
                      size={20}
                      color={COLORS.navy}
                    />
                  </Pressable>

                  {isExpanded ? (
                    <View style={styles.expandedBody}>
                      <Image
                        source={service.image}
                        style={styles.serviceImage}
                        resizeMode="cover"
                      />
                      <Text style={styles.description}>{service.description}</Text>

                      <View style={styles.metaLine}>
                        <Ionicons
                          name="time-outline"
                          size={15}
                          color={COLORS.gold}
                        />
                        <Text style={styles.durationText}>
                          Durée indicative : {service.duration}
                        </Text>
                      </View>

                      <View style={styles.deliverablesBox}>
                        <Text style={styles.deliverablesHeading}>
                          Livrables & prestations
                        </Text>
                        {service.deliverables.map((item) => (
                          <View key={item} style={styles.deliverableRow}>
                            <Ionicons
                              name="checkmark"
                              size={15}
                              color={COLORS.gold}
                              style={{ marginTop: 2 }}
                            />
                            <Text style={styles.deliverableText}>{item}</Text>
                          </View>
                        ))}
                      </View>

                      <GoldButton
                        label={`Demander une étude ${service.title}`}
                        onPress={() => navigation.navigate('Contact')}
                        variant="navy"
                        iconName="arrow-forward-outline"
                      />
                    </View>
                  ) : null}
                </View>
              </FadeInView>
            );
          })}
        </View>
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
  kicker: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    color: COLORS.gold,
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  pageTitle: {
    fontFamily: FONTS.displayBold,
    fontSize: 32,
    color: COLORS.navy,
  },
  lead: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.inkMuted,
    marginTop: 6,
  },
  list: {
    paddingHorizontal: SPACING.lg,
    gap: 14,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    minHeight: 72,
  },
  indexBadge: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.beige,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  indexText: {
    fontFamily: FONTS.displayBold,
    fontSize: 17,
    color: COLORS.navy,
  },
  titleWrap: {
    flex: 1,
    paddingRight: 8,
  },
  cardTitle: {
    fontFamily: FONTS.displaySemiBold,
    fontSize: 22,
    color: COLORS.navy,
  },
  cardSubtitle: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12.5,
    color: COLORS.inkMuted,
    marginTop: 1,
  },
  expandedBody: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  serviceImage: {
    width: '100%',
    height: 175,
    borderRadius: RADII.md,
    marginTop: SPACING.md,
    marginBottom: 14,
  },
  description: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.ink,
  },
  metaLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  durationText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12.5,
    color: COLORS.navy,
  },
  deliverablesBox: {
    backgroundColor: COLORS.ivory,
    borderRadius: RADII.md,
    padding: 14,
    marginTop: 14,
    marginBottom: 16,
  },
  deliverablesHeading: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    color: COLORS.navy,
    marginBottom: 8,
  },
  deliverableRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 6,
  },
  deliverableText: {
    flex: 1,
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.inkMuted,
  },
});
