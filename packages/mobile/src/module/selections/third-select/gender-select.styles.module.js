import { StyleSheet } from 'react-native';
export function useStyle() {
    return StyleSheet.create({
        gradient: {
            flex: 1,
        },
        container: {
            flex: 1,
            justifyContent: 'center',
        },
        formContainer: {
            marginHorizontal: 20,
            paddingHorizontal: 20,
            paddingVertical: 40,
            borderRadius: 24,
            backgroundColor: 'rgba(255,255,255,0.06)',
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.12)',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 12 },
            shadowOpacity: 0.4,
            shadowRadius: 24,
            justifyContent: 'center',
        },
        header: {
            alignItems: 'center',
            marginBottom: 20,
        },
        title: {
            color: '#FFFFFF',
            fontSize: 30,
            fontWeight: '700',
            marginBottom: 8,
        },
        description: {
            color: '#B7B7C9',
            fontSize: 15,
            textAlign: 'center',
        },
        inputWrapper: {
            width: '100%',
            marginBottom: 20,
            position: 'relative',
        },
        selectLabel: {
            color: '#B7B7C9',
            fontSize: 13,
            marginBottom: 8,
        },
        selectBox: {
            height: 52,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: 'rgba(124,58,237,0.55)',
            backgroundColor: 'rgba(10,10,25,0.92)',
            justifyContent: 'center',
            paddingHorizontal: 16,
        },
        selectText: {
            fontSize: 15,
            color: '#FFFFFF',
        },
        dropdown: {
            position: 'absolute',
            top: 75,
            left: 0,
            right: 0,
            zIndex: 1000,
            borderRadius: 14,
            backgroundColor: 'rgba(15,15,35,0.98)',
            borderWidth: 1,
            borderColor: 'rgba(124,58,237,0.4)',
            overflow: 'hidden',
        },
        dropdownItem: {
            paddingVertical: 14,
            paddingHorizontal: 16,
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(255,255,255,0.06)',
        },
        dropdownText: {
            color: '#FFFFFF',
            fontSize: 15,
        },
    });
}
