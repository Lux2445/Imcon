import { StyleSheet } from 'react-native';
export function useInputStyles(hasError) {
    return StyleSheet.create({
        wrapper: {
            width: '100%',
        },
        label: {
            color: '#CFCFE6',
            fontSize: 13,
            marginBottom: 6,
            marginLeft: 4,
        },
        inputContainer: {
            position: 'relative',
        },
        input: {
            backgroundColor: 'rgba(10,10,25,0.92)',
            color: '#FFFFFF',
            height: 52,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: hasError ? '#EF4444' : 'rgba(124,58,237,0.55)',
            paddingLeft: 16,
            paddingRight: 48, // 👁️
            fontSize: 15,
            shadowColor: '#7c3aed',
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.12,
            shadowRadius: 8,
            elevation: 3,
        },
        eyeButton: {
            position: 'absolute',
            right: 14,
            top: '50%',
            transform: [{ translateY: -10 }],
            opacity: 0.8,
        },
        error: {
            marginTop: 6,
            marginLeft: 4,
            color: '#EF4444',
            fontSize: 12,
        },
    });
}
