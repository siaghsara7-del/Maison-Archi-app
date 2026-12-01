import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ProjectItem } from '../data/projects';
import { COLORS, FONTS, RADII, SPACING } from '../theme/theme';

interface ProjectCardProps {
  project: ProjectItem;
  onPress: () => void;
  compact?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onPress,
  compact = false,
}) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Voir le projet ${project.title}`}
      style={({ pressed }) => [
        styles.card,
        compact && styles.cardCompact,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={[styles.imageWrap, compact && styles.imageWrapCompact]}>
        <Image
          source={project.coverImage}
          style={styles.image}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(17, 21, 39, 0.78)']}
          style={styles.scrim}
        />
        <View style={styles.imageOverlayFooter}>
          <Text style={styles.metaText}>
            {project.category} · {project.location} · {project.surface}
          </Text>
          <Text style={styles.title}>{project.title}</Text>
        </View>
      </View>

      {!compact ? (
        <View style={styles.body}>
          <Text style={styles.summary} numberOfLines={2}>
            {project.summary}
          </Text>
          <View style={styles.footerRow}>
            <Text style={styles.yearText}>Livraison {project.year}</Text>
            <View style={styles.linkRow}>
              <Text style={styles.linkText}>Découvrir</Text>
              <Ionicons name="arrow-forward" size={14} color={COLORS.gold} />
            </View>
          </View>
        </View>
      ) : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  cardCompact: {
    width: 270,
    marginRight: SPACING.md,
    marginBottom: 0,
  },
  cardPressed: {
    opacity: 0.94,
    transform: [{ scale: 0.99 }],
  },
  imageWrap: {
    height: 220,
    position: 'relative',
    backgroundColor: COLORS.navy,
  },
  imageWrapCompact: {
    height: 260,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
  },
  imageOverlayFooter: {
    position: 'absolute',
    left: SPACING.md,
    right: SPACING.md,
    bottom: SPACING.md,
  },
  metaText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 11,
    color: COLORS.goldLight,
    letterSpacing: 0.4,
    marginBottom: 4,
  },
  title: {
    fontFamily: FONTS.displaySemiBold,
    fontSize: 22,
    color: COLORS.white,
  },
  body: {
    padding: SPACING.md,
    backgroundColor: COLORS.white,
  },
  summary: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: COLORS.inkMuted,
  },
  footerRow: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  yearText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12,
    color: COLORS.inkMuted,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  linkText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    color: COLORS.navy,
  },
});
