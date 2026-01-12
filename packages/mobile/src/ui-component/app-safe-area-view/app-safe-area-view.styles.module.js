import { StyleSheet } from 'react-native';
export function useStyle() {
    return StyleSheet.create({
        wrapper: {
            flex: 1,
            paddingVertical: 30,
            paddingHorizontal: 20,
            backgroundColor: '#F9FAFC',
        },
    });
}
