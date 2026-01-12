import { StyleSheet } from 'react-native';
export function useStyle() {
    return StyleSheet.create({
        root: {
            flex: 1,
            paddingHorizontal: 16,
            paddingTop: 28,
        },
        title: {
            color: '#FFFFFF',
            fontSize: 22,
            fontWeight: '700',
        },
        settingTitle: {
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
        },
        sectionLabel: {
            color: '#9CA3AF',
            fontSize: 12,
            marginBottom: 8,
            marginLeft: 4,
            letterSpacing: 1,
        },
        card: {
            backgroundColor: '#1F1B3A',
            borderRadius: 16,
            marginBottom: 24,
            overflow: 'hidden',
        },
        row: {
            paddingHorizontal: 16,
            paddingVertical: 16,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        rowTitle: {
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: '500',
        },
        rowRight: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
        },
        rowValue: {
            color: '#9CA3AF',
            fontSize: 13,
        },
        arrow: {
            color: '#6B7280',
            fontSize: 18,
            marginLeft: 4,
        },
        divider: {
            height: 1,
            backgroundColor: 'rgba(255,255,255,0.06)',
            marginLeft: 16,
        },
        logoutRow: {
            paddingHorizontal: 16,
            paddingVertical: 16,
        },
        logoutText: {
            color: '#EF4444',
            fontSize: 14,
            fontWeight: '600',
        },
        topBar: {
            top: 0,
            left: 0,
            right: 0,
            height: 56,
            flexDirection: 'row',
            alignItems: 'center',
        },
        burger: {
            width: 40,
            height: 40,
            justifyContent: 'center',
        },
    });
}
