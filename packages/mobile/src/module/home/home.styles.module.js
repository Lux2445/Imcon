import { StyleSheet } from 'react-native';
export function useStyle() {
    return StyleSheet.create({
        gradient: {
            flex: 1,
            padding: 16,
            paddingTop: 46,
        },
        topBar: {
            top: 0,
            left: 0,
            right: 0,
            height: 56,
            flexDirection: 'row',
            alignItems: 'center',
        },
        wrapper: {
            marginTop: 0,
        },
        burger: {
            width: 40,
            height: 40,
            justifyContent: 'center',
        },
        topTitle: {
            flex: 1,
            textAlign: 'center',
            fontSize: 16,
            fontWeight: '700',
            color: '#fff',
        },
        avatar: {
            width: 34,
            height: 34,
            borderRadius: 17,
            backgroundColor: '#FF6B6B',
        },
        scroll: {
            paddingBottom: 40,
        },
        greeting: {
            marginBottom: 20,
            display: 'flex',
            flexDirection: 'row',
            gap: 16,
        },
        hello: {
            fontSize: 24,
            fontWeight: '700',
            color: '#FFFFFF',
        },
        subtitle: {
            fontSize: 13,
            color: '#A5A3C7',
            marginTop: 4,
            marginBottom: 10,
        },
        mainCard: {
            backgroundColor: 'rgba(255,255,255,0.06)',
            borderRadius: 20,
            padding: 20,
            marginBottom: 20,
        },
        greetingText: {},
        greetingTextWrapper: {
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 35,
        },
        mainTop: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        cardLabel: {
            fontSize: 13,
            color: '#A5A3C7',
        },
        lightning: {
            width: 36,
            height: 36,
            borderRadius: 12,
            backgroundColor: 'rgba(255,255,255,0.1)',
            alignItems: 'center',
            justifyContent: 'center',
        },
        lightningText: {
            fontSize: 18,
        },
        amount: {
            fontSize: 36,
            fontWeight: '800',
            color: '#fff',
            marginVertical: 12,
        },
        statsRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        smallCard: {
            width: '48%',
            backgroundColor: 'rgba(255,255,255,0.05)',
            borderRadius: 16,
            padding: 14,
        },
        smallLabel: {
            fontSize: 12,
            color: '#A5A3C7',
            marginBottom: 6,
        },
        smallValue: {
            fontSize: 18,
            fontWeight: '700',
            color: '#fff',
        },
        growth: {
            marginTop: 14,
            backgroundColor: 'rgba(0,255,170,0.12)',
            paddingVertical: 8,
            borderRadius: 12,
            alignItems: 'center',
        },
        growthText: {
            fontSize: 12,
            color: '#3CFFC1',
        },
        bottomRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 24,
        },
        infoCard: {
            width: '48%',
            backgroundColor: 'rgba(255,255,255,0.06)',
            borderRadius: 18,
            padding: 16,
        },
        infoLabel: {
            fontSize: 12,
            color: '#A5A3C7',
            marginBottom: 8,
        },
        infoValue: {
            fontSize: 18,
            fontWeight: '700',
            color: '#fff',
        },
        flowHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
        },
        flowTitle: {
            fontSize: 18,
            fontWeight: '700',
            color: '#fff',
        },
        weekBtn: {
            backgroundColor: 'rgba(255,255,255,0.08)',
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 10,
        },
        weekText: {
            fontSize: 12,
            color: '#fff',
        },
        flowCard: {
            height: 160,
            borderRadius: 20,
            backgroundColor: 'rgba(255,255,255,0.05)',
        },
    });
}
