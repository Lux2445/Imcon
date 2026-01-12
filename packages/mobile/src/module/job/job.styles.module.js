import { StyleSheet } from 'react-native';
export const useStyle = () => StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        paddingTop: 46,
    },
    header: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
    },
    topBarWrapper: {
        display: 'flex',
        flexDirection: 'row',
        gap: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    filterButton: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: '#241B46',
        alignItems: 'center',
        justifyContent: 'center',
    },
    filterIcon: {
        color: '#FFFFFF',
        fontSize: 16,
    },
    subtitle: {
        marginTop: 4,
        color: '#8A88A8',
        fontSize: 14,
    },
    searchWrapper: {
        marginTop: 16,
        backgroundColor: '#241B46',
        borderRadius: 14,
        paddingHorizontal: 14,
    },
    searchInput: {
        height: 48,
        color: '#FFFFFF',
        fontSize: 15,
    },
    filters: {
        marginVertical: 16,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#241B46',
        marginRight: 10,
    },
    filterChipActive: {
        backgroundColor: '#4E8CFF',
    },
    filterText: {
        color: '#B7B6C8',
        fontSize: 14,
    },
    filterTextActive: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    card: {
        backgroundColor: '#241B46',
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    tag: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    tagText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    priceWrapper: {
        alignItems: 'flex-end',
    },
    price: {
        color: '#3EF0B5',
        fontSize: 18,
        fontWeight: '700',
    },
    rating: {
        color: '#FFD166',
        fontSize: 13,
    },
    cardTitle: {
        marginTop: 12,
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    chips: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 10,
    },
    chip: {
        backgroundColor: '#1A1335',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 10,
        marginRight: 8,
        marginBottom: 8,
    },
    chipText: {
        color: '#B7B6C8',
        fontSize: 12,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    footerText: {
        color: '#8A88A8',
        fontSize: 12,
    },
    footerTime: {
        color: '#FF5C8A',
        fontSize: 12,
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
