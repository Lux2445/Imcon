import React from 'react';
import {useStyle} from './icon.styles.module';

import * as SolidIcons from '@fortawesome/free-solid-svg-icons';
import * as RegularIcons from '@fortawesome/free-regular-svg-icons';

import {IconDefinition} from '@fortawesome/fontawesome-svg-core';
import {FontAwesomeIcon} from '@fortawesome/react-native-fontawesome';

import {
  GestureResponderEvent,
  Pressable,
  StyleProp,
  ViewStyle,
} from 'react-native';

/**
 * Доступные стили иконок
 */
type IconVariant = 'solid' | 'regular';

/**
 * Имена иконок из обоих пакетов
 */
export type IconName = keyof typeof SolidIcons | keyof typeof RegularIcons;

type Props = {
  name: IconName;
  variant?: IconVariant;
  size?: number;
  color?: string;
  containerStyle?: StyleProp<any>;
  onPressOut?: (event: GestureResponderEvent) => void;
  onPressIn?: (event: GestureResponderEvent) => void;
  onPress?: (event: GestureResponderEvent) => void;
  mode?: 'default' | 'square' | 'round' | 'small' | 'blank';
  style?: ViewStyle;
};

export function Icon({
  name,
  variant = 'solid',
  size = 20,
  color,
  mode = 'default',
  style,
  onPress,
  onPressIn,
  onPressOut,
  containerStyle,
}: Props) {
  const styles = useStyle();

  const iconPack = variant === 'regular' ? RegularIcons : SolidIcons;

  const icon = iconPack[name as keyof typeof iconPack] as
    | IconDefinition
    | undefined;

  if (!icon) {
    console.warn(`Icon "${name}" not found in ${variant} icons.`);
    return null;
  }

  return (
    <Pressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={[styles.default, styles[mode], containerStyle, style]}>
      <FontAwesomeIcon icon={icon} size={size} color={color} />
    </Pressable>
  );
}
