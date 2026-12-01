import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, FONTS, SPACING } from '../theme/theme';

interface HeaderBrandProps {
  subtitle?: string;
  compact?: boolean;
}

export const HeaderBrand: React.FC<HeaderBrandProps> = ({
  subtitle,
  compact = false,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={[styles.logoFrame, compact && styles.logoFrameCompact]}>
          <Image
            source={require('../../assets/images/maison_archi_logo.png')}
            style={[styles.logoImage, compact && styles.logoImageCompact]}
            resizeMode="contain"
            accessibilityLabel="Logo officiel MAISON ARCHI"
          />
        </View>
        {subtitle ? (
          <View style={styles.textBlock}>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoFrame: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  logoFrameCompact: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  logoImage: {
    width: 92,
    height: 44,
  },
  logoImageCompact: {
    width: 78,
    height: 36,
  },
  textBlock: {
    marginLeft: 10,
    justifyContent: 'center',
  },
  subtitle: {
    fontFamily: FONTS.sansMedium,
    fontSize: 11.5,
    color: COLORS.inkMuted,
  },
});
