import { StyleSheet } from 'react-native';
export function useButtonStyles(size, disabled) {
    const sizes = {
        sm: {
            height: 40,
            fontSize: 14,
            borderRadius: 12,
        },
        md: {
            height: 52,
            fontSize: 16,
            borderRadius: 14,
        },
        lg: {
            height: 60,
            fontSize: 18,
            borderRadius: 18,
        },
    };
    const current = sizes[size];
    return StyleSheet.create({
        button: {
            width: '100%',
            height: current.height,
            borderRadius: current.borderRadius,
            backgroundColor: disabled ? '#3a3a4a' : '#7c3aed',
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: disabled ? 'transparent' : '#a855f7',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.45,
            shadowRadius: 16,
            elevation: disabled ? 0 : 8,
        },
        text: {
            color: '#FFFFFF',
            fontSize: current.fontSize,
            fontWeight: '600',
            letterSpacing: 0.4,
        },
    });
}
