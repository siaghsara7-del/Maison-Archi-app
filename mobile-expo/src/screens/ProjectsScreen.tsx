import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FadeInView } from '../components/FadeInView';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectCategory, PROJECTS } from '../data/projects';
import { COLORS, FONTS, RADII, SPACING } from '../theme/theme';
import { RootStackParamList } from '../types/navigation';

const CATEGORIES: ProjectCategory[] = [
  'Tous',
  'Aménagement',
  'Construction',
  'Décoration',
  'Design 3D',
];

export const ProjectsScreen: React.FC = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Tous');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Tous') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <FadeInView delay={40}>
          <View style={styles.header}>
            <Text style={styles.kicker}>Portfolio architectural</Text>
            <Text style={styles.pageTitle}>Nos Réalisations</Text>
            <Text style={styles.lead}>
              Appartements haussmanniens, villas méditerranéennes et études 3D immersives.
            </Text>
          </View>
        </FadeInView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <Pressable
                key={category}
                onPress={() => setActiveCategory(category)}
                style={[styles.filterButton, active && styles.filterButtonActive]}
              >
                <Text
                  style={[styles.filterText, active && styles.filterTextActive]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.gallery}>
          {filteredProjects.map((project, index) => (
            <FadeInView key={project.id} delay={80 + index * 50}>
              <ProjectCard
                project={project}
                onPress={() =>
                  navigation.navigate('ProjectDetail', { projectId: project.id })
                }
              />
            </FadeInView>
          ))}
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
    paddingBottom: SPACING.sm,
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
  filterRow: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    gap: 8,
  },
  filterButton: {
    minHeight: 40,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
  },
  filterButtonActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  filterText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    color: COLORS.inkMuted,
  },
  filterTextActive: {
    color: COLORS.goldLight,
    fontFamily: FONTS.sansSemiBold,
  },
  gallery: {
    paddingHorizontal: SPACING.lg,
    marginTop: 4,
  },
});
