import { StyleSheet } from 'react-native';
export function useStyle() {
    return StyleSheet.create({
        checkboxContainer: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        checkbox: {
            width: 20,
            height: 20,
            borderWidth: 2,
            borderRadius: 50,
            borderColor: '#1677F6',
            marginRight: 10,
            justifyContent: 'center',
            alignItems: 'center',
        },
        innerCheckbox: {
            width: 12,
            height: 12,
            borderRadius: 50,
            backgroundColor: '#1677F6',
        },
        label: {
            fontSize: 16,
            color: '#333',
        },
    });
}
