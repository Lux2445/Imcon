import React from 'react';
import { Text, TouchableOpacity, ActivityIndicator, } from 'react-native';
import { useButtonStyles } from './button.styles.module';
export function Button({ title, onPress, size = 'md', disabled = false, loading = false, style, }) {
    const styles = useButtonStyles(size, disabled);
    return (React.createElement(TouchableOpacity, { activeOpacity: 0.85, disabled: disabled || loading, onPress: onPress, style: [styles.button, style] }, loading ? (React.createElement(ActivityIndicator, { color: "#fff" })) : (React.createElement(Text, { style: styles.text }, title))));
}
