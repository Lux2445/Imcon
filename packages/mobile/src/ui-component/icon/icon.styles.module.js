import { StyleSheet } from 'react-native';
export function useStyle() {
    return StyleSheet.create({
        default: {
            alignItems: 'center',
            justifyContent: 'center',
        },
        square: {
            width: 45,
            height: 45,
            borderRadius: 12,
            alignItems: 'center',
            backgroundColor: '#0C63E7',
            justifyContent: 'center',
        },
        round: {
            width: 45,
            height: 45,
            borderRadius: 50,
            alignItems: 'center',
            backgroundColor: '#0C63E7',
            justifyContent: 'center',
        },
        small: {
            width: 35,
            height: 35,
            backgroundColor: '#0C63E7',
            borderRadius: 50,
        },
        blank: {
            width: 35,
            height: 35,
            backgroundColor: '#4c9ce2',
            borderRadius: 50,
        },
    });
}
