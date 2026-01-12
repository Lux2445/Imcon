import {StyleSheet, Platform} from 'react-native';

export function useStyle() {
  return StyleSheet.create({
    gradient: {
      flex: 1,
    },

    container: {
      flex: 1,
      justifyContent: 'center',
    },
    skillsLimitNote: {
      fontSize: 12,
      color: '#EF4444',
      marginTop: 8,
      fontFamily: 'Inter-Regular',
      textAlign: 'center',
    },

    addButton: {
      backgroundColor: '#4F46E5',
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 8,
      marginTop: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },

    addButtonDisabled: {
      backgroundColor: '#6B7280',
      opacity: 0.7,
    },

    addButtonText: {
      color: 'white',
      fontSize: 14,
      fontFamily: 'Inter-Medium',
    },

    formContainer: {
      marginHorizontal: 20,
      paddingHorizontal: 20,
      paddingBottom: 60,
      borderRadius: 24,
      maxHeight: 540,
      backgroundColor: 'rgba(255,255,255,0.06)',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.12)',
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 12},
      shadowOpacity: 0.4,
      shadowRadius: 24,
      justifyContent: 'center',
    },

    ageNote: {
      fontSize: 12,
      color: '#EF4444',
      marginTop: 4,
      fontFamily: 'Inter-Regular',
    },

    header: {
      alignItems: 'center',
      paddingTop: Platform.OS === 'ios' ? 60 : 40,
      paddingBottom: 24,
    },

    title: {
      color: '#FFFFFF',
      fontSize: 30,
      fontWeight: '700',
    },

    description: {
      color: '#B7B7C9',
      fontSize: 15,
      marginTop: 6,
      textAlign: 'center',
    },

    inputWrapper: {
      width: '100%',
      marginBottom: 12,
      gap: 10,
      position: 'relative',
    },

    selectLabel: {
      color: '#B7B7C9',
      fontSize: 13,
      marginBottom: 6,
    },

    selectBox: {
      height: 52,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: 'rgba(124,58,237,0.55)',
      backgroundColor: 'rgba(10,10,25,0.92)',
      justifyContent: 'center',
      paddingHorizontal: 16,
    },

    selectText: {
      fontSize: 15,
      color: '#FFFFFF',
    },

    dropdown: {
      position: 'absolute',
      top: 75,
      left: 0,
      right: 0,
      zIndex: 1000,

      borderRadius: 14,
      backgroundColor: 'rgba(15,15,35,0.98)',
      borderWidth: 1,
      borderColor: 'rgba(124,58,237,0.4)',
      overflow: 'hidden',
    },

    dropdownItem: {
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(255,255,255,0.06)',
    },

    dropdownText: {
      color: '#FFFFFF',
      fontSize: 15,
    },

    // Стили для чипов навыков
    chipsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: 2,
      gap: 1,
    },
    chip: {
      flexDirection: 'row',
      marginLeft: 5,
      alignItems: 'center',
      backgroundColor: 'rgba(124,58,237,0.6)',
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 6,
      marginBottom: 8,
    },
    chipText: {
      color: '#fff',
      fontSize: 14,
      maxWidth: 150, // чтобы текст не выходил за пределы
    },
    chipRemove: {
      marginLeft: 8,
    },
    chipRemoveText: {
      color: '#F87171',
      fontWeight: 'bold',
      fontSize: 14,
    },
    skillsCounter: {
      fontSize: 14,
      color: '#60A5FA',
      marginTop: 8,
      fontFamily: 'Inter-Medium',
      textAlign: 'center',
    },

    maxLimitMessage: {
      backgroundColor: 'rgba(96, 165, 250, 0.1)',
      padding: 12,
      borderRadius: 8,
      marginTop: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: '#60A5FA',
    },

    maxLimitText: {
      fontSize: 14,
      color: '#60A5FA',
      fontFamily: 'Inter-Regular',
      textAlign: 'center',
    },

    continueButton: {
      marginTop: 24,
    },
  });
}
