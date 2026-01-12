import { StyleSheet } from 'react-native';
export function useStyle() {
    return StyleSheet.create({
        container: {
            position: 'absolute',
            top: '40%',
            left: 24,
            right: 24,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.25,
            shadowRadius: 20,
            elevation: 10,
            zIndex: 1000,
        },
        card: {
            borderRadius: 22,
            padding: 24,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.12)',
            alignItems: 'center',
            backgroundColor: 'rgba(20,20,40,0.95)',
        },
        icon: {
            fontSize: 36,
            marginBottom: 12,
        },
        title: {
            color: '#FFFFFF',
            fontSize: 20,
            fontWeight: '700',
            marginBottom: 8,
            textAlign: 'center',
        },
        message: {
            color: '#C7C7E1',
            fontSize: 15,
            lineHeight: 22,
            textAlign: 'center',
            marginBottom: 20,
        },
        button: {
            borderRadius: 14,
            overflow: 'hidden',
            width: '100%',
        },
        buttonGradient: {
            height: 48,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 14,
        },
        buttonText: {
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '600',
        },
    });
}
