import { StyleSheet } from 'react-native';
export const useStyle = () => StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        paddingTop: 46,
    },
    topBarWrapper: {
        display: 'flex',
        flexDirection: 'row',
        gap: 20,
    },
    header: {
        marginBottom: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#3EF0B5',
    },
    subtitle: {
        color: '#8A88A8',
        fontSize: 14,
        marginTop: 4,
    },
    balanceCard: {
        backgroundColor: '#241B46',
        borderRadius: 20,
        padding: 16,
    },
    balanceHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    balanceLabel: {
        color: '#B7B6C8',
        fontSize: 13,
    },
    walletIcon: {
        width: 24,
        height: 24,
        borderRadius: 8,
        backgroundColor: '#4E8CFF',
    },
    balanceValue: {
        fontSize: 28,
        fontWeight: '700',
        color: '#FFFFFF',
        marginVertical: 12,
    },
    balanceStats: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    stat: {
        backgroundColor: '#1A1335',
        borderRadius: 14,
        padding: 12,
        width: '48%',
    },
    statLabel: {
        color: '#8A88A8',
        fontSize: 12,
    },
    statIncome: {
        color: '#3EF0B5',
        fontSize: 16,
        fontWeight: '600',
        marginTop: 4,
    },
    statExpense: {
        color: '#FF5C8A',
        fontSize: 16,
        fontWeight: '600',
        marginTop: 4,
    },
    sectionHeader: {
        marginTop: 24,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sectionTitle: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
    link: {
        color: '#4E8CFF',
        fontSize: 13,
    },
    expensesCard: {
        backgroundColor: '#241B46',
        borderRadius: 20,
        padding: 16,
        flexDirection: 'row',
    },
    chartPlaceholder: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#1A1335',
        marginRight: 16,
    },
    expenseList: {
        flex: 1,
        justifyContent: 'center',
    },
    expenseItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 8,
    },
    expenseLabel: {
        color: '#B7B6C8',
        flex: 1,
        fontSize: 13,
    },
    expenseValue: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '500',
    },
    plusButton: {
        width: 28,
        height: 28,
        borderRadius: 10,
        backgroundColor: '#241B46',
        alignItems: 'center',
        justifyContent: 'center',
    },
    plusText: {
        color: '#FFFFFF',
        fontSize: 18,
    },
    goalCard: {
        backgroundColor: '#241B46',
        borderRadius: 18,
        padding: 16,
        width: 180,
        marginRight: 12,
    },
    goalTitle: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    goalAmount: {
        color: '#8A88A8',
        fontSize: 12,
        marginVertical: 6,
    },
    progressBar: {
        height: 6,
        backgroundColor: '#1A1335',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#4E8CFF',
    },
    progressText: {
        marginTop: 6,
        color: '#FFFFFF',
        fontSize: 12,
        alignSelf: 'flex-end',
    },
    banner: {
        marginTop: 24,
        backgroundColor: '#241B46',
        borderRadius: 20,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
    },
    bannerIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFB703',
        marginRight: 12,
    },
    bannerText: {
        flex: 1,
    },
    bannerTitle: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    bannerSubtitle: {
        color: '#8A88A8',
        fontSize: 12,
        marginTop: 2,
    },
    bannerButton: {
        backgroundColor: '#4E8CFF',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 12,
    },
    bannerButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    burger: {
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    topBar: {
        top: 0,
        left: 0,
        right: 0,
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
    },
});
