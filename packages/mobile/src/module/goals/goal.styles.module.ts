import {StyleSheet} from 'react-native';

export function useStyle() {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: '#0D0F1A',
      paddingTop: 46,
    },
    content: {
      padding: 16,
      paddingBottom: 40,
    },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    title: {
      fontSize: 26,
      fontWeight: '700',
      color: '#fff',
    },
    subtitle: {
      marginTop: 4,
      color: '#8E93B0',
      fontSize: 13,
    },

    level: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      backgroundColor: '#1C1F33',
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 20,
      maxWidth: 75,
    },
    goalLevel: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
    },
    levelText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '600',
    },

    card: {
      backgroundColor: '#16182A',
      borderRadius: 16,
      padding: 16,
      marginBottom: 24,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    cardTitle: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
    badge: {
      backgroundColor: '#2A2D4A',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
    },
    badgeText: {
      color: '#F5C26B',
      fontSize: 11,
      fontWeight: '500',
    },
    cardDescription: {
      marginTop: 10,
      color: '#9AA0C3',
      fontSize: 13,
      lineHeight: 18,
    },

    progressLabel: {
      marginTop: 14,
      marginBottom: 6,
      color: '#7F85B2',
      fontSize: 12,
    },
    progressBar: {
      height: 6,
      backgroundColor: '#262A45',
      borderRadius: 6,
      overflow: 'hidden',
    },
    progressFill: {
      width: '60%',
      height: '100%',
      backgroundColor: '#FF4D8D',
      borderRadius: 6,
    },

    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    sectionTitle: {
      color: '#fff',
      fontSize: 18,
      fontWeight: '600',
      marginBottom: 12,
    },
    addBtn: {
      width: 32,
      height: 32,
      borderRadius: 10,
      backgroundColor: '#2A2D4A',
      alignItems: 'center',
      justifyContent: 'center',
    },

    task: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#16182A',
      borderRadius: 14,
      padding: 14,
      marginBottom: 10,
    },
    checkbox: {
      width: 20,
      height: 20,
      borderRadius: 6,
      borderWidth: 1.5,
      borderColor: '#3C4166',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    checkboxDone: {
      backgroundColor: '#4CAF50',
      borderColor: '#4CAF50',
    },
    taskText: {
      color: '#fff',
      fontSize: 14,
      flex: 1,
    },
    taskTextDone: {
      color: '#6E7398',
      textDecorationLine: 'line-through',
    },

    badges: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 6,
    },
    badgeCard: {
      flex: 1,
      backgroundColor: '#16182A',
      borderRadius: 16,
      alignItems: 'center',
      paddingVertical: 16,
      marginHorizontal: 4,
    },
    badgeTitle: {
      marginTop: 8,
      color: '#fff',
      fontSize: 11,
      fontWeight: '600',
      textAlign: 'center',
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
