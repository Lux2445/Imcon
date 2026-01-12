import { StyleSheet } from 'react-native';
export function useStyle() {
    return StyleSheet.create({
        root: {
            flex: 1,
            paddingHorizontal: 16,
            paddingTop: 46,
        },
        header: {
            alignItems: 'center',
            marginBottom: 24,
        },
        title: {
            color: '#EC4899',
            fontSize: 22,
            fontWeight: '700',
        },
        subtitle: {
            color: '#9CA3AF',
            fontSize: 13,
            marginTop: 4,
        },
        avatarBlock: {
            alignItems: 'center',
            marginBottom: 24,
        },
        avatarWrapper: {
            position: 'relative',
            marginBottom: 12,
        },
        avatar: {
            width: 110,
            height: 110,
            borderRadius: 55,
            borderWidth: 3,
            borderColor: '#EC4899',
        },
        onlineDot: {
            position: 'absolute',
            right: 6,
            bottom: 6,
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: '#22C55E',
            borderWidth: 2,
            borderColor: '#0E0B1E',
        },
        name: {
            color: '#FFFFFF',
            fontSize: 18,
            fontWeight: '700',
        },
        username: {
            color: '#9CA3AF',
            fontSize: 13,
            marginTop: 4,
        },
        stats: {
            flexDirection: 'row',
            gap: 12,
            marginBottom: 28,
        },
        statCard: {
            flex: 1,
            backgroundColor: '#1F1B3A',
            borderRadius: 16,
            paddingVertical: 16,
            alignItems: 'center',
        },
        statValue: {
            color: '#FFFFFF',
            fontSize: 18,
            fontWeight: '700',
        },
        statLabel: {
            color: '#9CA3AF',
            fontSize: 11,
            marginTop: 4,
        },
        sectionTitle: {
            color: '#9CA3AF',
            fontSize: 12,
            marginBottom: 12,
            marginLeft: 4,
            letterSpacing: 1,
        },
        orderCard: {
            backgroundColor: '#1F1B3A',
            borderRadius: 16,
            padding: 16,
            marginBottom: 12,
        },
        orderHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 10,
        },
        orderTitle: {
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: '600',
            flex: 1,
            marginRight: 8,
        },
        orderPrice: {
            color: '#A78BFA',
            fontSize: 14,
            fontWeight: '700',
        },
        orderFooter: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        orderDate: {
            color: '#9CA3AF',
            fontSize: 12,
        },
        statusBadge: {
            backgroundColor: 'rgba(34,197,94,0.15)',
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 8,
        },
        statusText: {
            color: '#22C55E',
            fontSize: 12,
            fontWeight: '600',
        },
        logout: {
            marginTop: 24,
            alignItems: 'center',
            marginBottom: 40,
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
