import { StyleSheet } from 'react-native';
export function useStyle() {
    return StyleSheet.create({
        overlay: {
            ...StyleSheet.absoluteFillObject,
            backgroundColor: 'rgba(0,0,0,0.5)',
        },
        sheet: {
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
        },
        gradient: {
            height: 360,
            padding: 20,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
        },
        title: {
            color: '#fff',
            fontSize: 18,
            fontWeight: '600',
            textAlign: 'center',
            marginBottom: 12,
        },
        pickerRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            height: 220,
        },
        column: {
            width: '48%',
        },
        timeItem: {
            height: 44,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 14,
            marginVertical: 2,
        },
        timeText: {},
        buttonsRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 16,
        },
        cancel: {
            color: '#9CA3AF',
            fontSize: 16,
        },
        confirm: {
            color: '#a78bfa',
            fontSize: 16,
            fontWeight: '600',
        },
    });
}
