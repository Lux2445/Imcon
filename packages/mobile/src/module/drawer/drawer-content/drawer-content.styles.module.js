import { StyleSheet } from 'react-native';
export function useStyle() {
    return StyleSheet.create({
        root: {
            flex: 1,
            paddingTop: 40,
        },
        container: {
            paddingHorizontal: 16,
            paddingTop: 28,
        },
        userBlock: {
            flexDirection: 'row',
            marginBottom: 32,
        },
        avatar: {
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: '#F97316',
            marginRight: 12,
        },
        userInfo: {
            flex: 1,
        },
        userName: {
            color: '#FFFFFF',
            fontSize: 18,
            fontWeight: '700',
        },
        levelRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 6,
        },
        levelBadge: {
            backgroundColor: '#6D28D9',
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 8,
            marginRight: 8,
        },
        levelText: {
            color: '#FFFFFF',
            fontSize: 12,
            fontWeight: '600',
        },
        xp: {
            color: '#A78BFA',
            fontSize: 12,
        },
        progressLabel: {
            marginTop: 8,
            color: '#9CA3AF',
            fontSize: 12,
        },
        progressTrack: {
            height: 6,
            backgroundColor: '#1F1B3A',
            borderRadius: 6,
            overflow: 'hidden',
            marginTop: 6,
        },
        progressFill: {
            width: '75%',
            height: '100%',
            borderRadius: 6,
        },
        menu: {
            gap: 8,
        },
        text: {
            color: '#9CA3AF',
            fontSize: 15,
        },
        logout: {
            height: 56,
            borderTopWidth: 1,
            borderTopColor: '#1F1B3A',
            paddingHorizontal: 16,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
        },
        logoutText: {
            color: '#9CA3AF',
            fontSize: 14,
        },
        activeItem: {
            flexDirection: 'row',
            alignItems: 'center',
            padding: 14,
            borderRadius: 10,
        },
        item: {
            flexDirection: 'row',
            alignItems: 'center',
            padding: 14,
            borderRadius: 16,
        },
        activeText: {
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: '600',
            marginLeft: 12,
        },
        itemText: {
            color: '#A5B4FC',
            fontSize: 16,
            marginLeft: 12,
        },
    });
}
