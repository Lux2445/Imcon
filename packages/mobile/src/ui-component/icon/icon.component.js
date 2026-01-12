import React from 'react';
import { useStyle } from './icon.styles.module';
import * as SolidIcons from '@fortawesome/free-solid-svg-icons';
import * as RegularIcons from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { Pressable, } from 'react-native';
export function Icon({ name, variant = 'solid', size = 20, color, mode = 'default', style, onPress, onPressIn, onPressOut, containerStyle, }) {
    const styles = useStyle();
    const iconPack = variant === 'regular' ? RegularIcons : SolidIcons;
    const icon = iconPack[name];
    if (!icon) {
        console.warn(`Icon "${name}" not found in ${variant} icons.`);
        return null;
    }
    return (React.createElement(Pressable, { onPress: onPress, onPressIn: onPressIn, onPressOut: onPressOut, style: [styles.default, styles[mode], containerStyle, style] },
        React.createElement(FontAwesomeIcon, { icon: icon, size: size, color: color })));
}
