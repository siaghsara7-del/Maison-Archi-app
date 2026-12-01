import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { FadeInView } from '../components/FadeInView';
import { GoldButton } from '../components/GoldButton';
import { PROJECTS } from '../data/projects';
import { COLORS, FONTS, RADII, SPACING } from '../theme/theme';
import { RootStackParamList } from '../types/navigation';

type DetailRouteProp = RouteProp<RootStackParamList, 'ProjectDetail'>;

export const ProjectDetailScreen: React.FC = () => {
  const route = useRoute<DetailRouteProp>();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const project =
    PROJECTS.find((item) => item.id === route.params.projectId) ?? PROJECTS[0];

  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const activeImage = project.gallery[selectedPhotoIndex] ?? project.coverImage;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          accessibilityLabel="Retour aux projets"
        >
          <Ionicons name="arrow-back" size={20} color={COLORS.navy} />
          <Text style={styles.backText}>Retour</Text>
        </Pressable>
        <Text style={styles.topCategory}>{project.category}</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <FadeInView delay={40}>
          <View style={styles.mainPhotoWrap}>
            <Image
              source={activeImage}
              style={styles.mainPhoto}
              resizeMode="cover"
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.thumbRow}
          >
            {project.gallery.map((img, idx) => {
              const selected = idx === selectedPhotoIndex;
              return (
                <Pressable
                  key={idx}
                  onPress={() => setSelectedPhotoIndex(idx)}
                  style={[
                    styles.thumbWrap,
                    selected && styles.thumbWrapSelected,
                  ]}
                >
                  <Image
                    source={img}
                    style={styles.thumbImage}
                    resizeMode="cover"
                  />
                </Pressable>
              );
            })}
          </ScrollView>
        </FadeInView>

        <FadeInView delay={120}>
          <View style={styles.content}>
            <Text style={styles.metaLine}>
              {project.location} · Livré en {project.year}
            </Text>
            <Text style={styles.title}>{project.title}</Text>
            <Text style={styles.summary}>{project.summary}</Text>

            <View style={styles.specsGrid}>
              <View style={styles.specCard}>
                <Text style={styles.specLabel}>Surface</Text>
                <Text style={styles.specValue}>{project.surface}</Text>
              </View>
              <View style={styles.specCard}>
                <Text style={styles.specLabel}>Durée</Text>
                <Text style={styles.specValue}>{project.duration}</Text>
              </View>
              <View style={styles.specCard}>
                <Text style={styles.specLabel}>Discipline</Text>
                <Text style={styles.specValue}>{project.category}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.sectionHeading}>Parti pris architectural</Text>
            <Text style={styles.story}>{project.story}</Text>

            <Text style={[styles.sectionHeading, { marginTop: 22 }]}>
              Matériaux sélectionnés
            </Text>
            <View style={styles.materialsList}>
              {project.materials.map((mat) => (
                <View key={mat} style={styles.materialRow}>
                  <View style={styles.goldSquare} />
                  <Text style={styles.materialText}>{mat}</Text>
                </View>
              ))}
            </View>

            <GoldButton
              label="Discuter d’un projet similaire"
              onPress={() =>
                navigation.navigate('MainTabs', {
                  screen: 'Contact',
                } as never)
              }
              variant="gold"
              iconName="chatbubble-outline"
              style={{ marginTop: 26 }}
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
  topBar: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.ivory,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 40,
    gap: 6,
  },
  backText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    color: COLORS.navy,
  },
  topCategory: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12.5,
    color: COLORS.gold,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  mainPhotoWrap: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    borderRadius: RADII.xl,
    overflow: 'hidden',
    backgroundColor: COLORS.navy,
    height: 270,
  },
  mainPhoto: {
    width: '100%',
    height: '100%',
  },
  thumbRow: {
    paddingHorizontal: SPACING.lg,
    paddingTop: 12,
    gap: 10,
  },
  thumbWrap: {
    width: 78,
    height: 58,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    opacity: 0.72,
  },
  thumbWrapSelected: {
    borderColor: COLORS.gold,
    opacity: 1,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  metaLine: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    color: COLORS.gold,
    marginBottom: 4,
  },
  title: {
    fontFamily: FONTS.displayBold,
    fontSize: 32,
    lineHeight: 36,
    color: COLORS.navy,
  },
  summary: {
    fontFamily: FONTS.sansMedium,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.ink,
    marginTop: 10,
  },
  specsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  specCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: RADII.md,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  specLabel: {
    fontFamily: FONTS.sansRegular,
    fontSize: 11.5,
    color: COLORS.inkMuted,
  },
  specValue: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    color: COLORS.navy,
    marginTop: 3,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 22,
  },
  sectionHeading: {
    fontFamily: FONTS.displaySemiBold,
    fontSize: 23,
    color: COLORS.navy,
    marginBottom: 8,
  },
  story: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14.5,
    lineHeight: 23,
    color: COLORS.inkMuted,
  },
  materialsList: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  materialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  goldSquare: {
    width: 7,
    height: 7,
    backgroundColor: COLORS.gold,
    transform: [{ rotate: '45deg' }],
  },
  materialText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13.5,
    color: COLORS.navy,
  },
});
