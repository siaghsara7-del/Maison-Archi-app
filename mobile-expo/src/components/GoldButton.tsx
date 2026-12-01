import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADII } from '../theme/theme';

interface GoldButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'gold' | 'navy' | 'outline';
  iconName?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
}

export const GoldButton: React.FC<GoldButtonProps> = ({
  label,
  onPress,
  variant = 'gold',
  iconName,
  style,
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();
  };

  const isGold = variant === 'gold';
  const isNavy = variant === 'navy';
  const isOutline = variant === 'outline';

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={[
          styles.button,
          isGold && styles.buttonGold,
          isNavy && styles.buttonNavy,
          isOutline && styles.buttonOutline,
        ]}
      >
        {iconName ? (
          <Ionicons
            name={iconName}
            size={18}
            color={isOutline ? COLORS.navy : isGold ? COLORS.navy : COLORS.white}
            style={styles.icon}
          />
        ) : null}
        <Text
          numberOfLines={1}
          style={[
            styles.label,
            isGold && styles.labelGold,
            isNavy && styles.labelNavy,
            isOutline && styles.labelOutline,
          ]}
        >
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: RADII.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonGold: {
    backgroundColor: COLORS.gold,
  },
  buttonNavy: {
    backgroundColor: COLORS.navy,
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.borderGold,
  },
  icon: {
    marginRight: 8,
  },
  label: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    letterSpacing: 0.4,
  },
  labelGold: {
    color: COLORS.navy,
  },
  labelNavy: {
    color: COLORS.white,
  },
  labelOutline: {
    color: COLORS.navy,
  },
});
