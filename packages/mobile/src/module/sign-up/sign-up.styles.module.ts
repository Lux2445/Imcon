import {StyleSheet, Platform} from 'react-native';

export function useStyle() {
  return StyleSheet.create({
    gradient: {
      flex: 1,
    },

    container: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },

    header: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: Platform.OS === 'ios' ? 70 : 50,
      paddingBottom: 24,
    },

    title: {
      color: '#FFFFFF',
      fontSize: 30,
      fontWeight: '700',
      letterSpacing: 0.6,
    },

    formContainer: {
      flex: 1,
      marginHorizontal: 20,
      paddingHorizontal: 20,
      borderRadius: 24,
      paddingBottom: 60,
      maxHeight: 450,
      backgroundColor: 'rgba(255,255,255,0.06)',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.12)',
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 12},
      shadowOpacity: 0.4,
      shadowRadius: 24,
      justifyContent: 'center',
    },
    signUpButton: {
      marginTop: 10,
    },

    subtitle: {
      color: '#FFFFFF',
      fontSize: 22,
      fontWeight: '600',
      marginBottom: 6,
      textAlign: 'center',
    },

    description: {
      color: '#B7B7C9',
      fontSize: 15,
      marginBottom: 24,
      textAlign: 'center',
      lineHeight: 22,
    },
    inputWrapper: {
      width: '100%',
      marginBottom: 12,
    },

    input: {
      backgroundColor: 'rgba(10,10,25,0.92)',
      color: '#FFFFFF',

      height: 52,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: 'rgba(124,58,237,0.55)',

      paddingLeft: 16,
      paddingRight: 48,
      fontSize: 15,

      shadowColor: '#7c3aed',
      shadowOffset: {width: 0, height: 3},
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 3,
    },

    eyeButton: {
      position: 'absolute',
      right: 14,
      top: '50%',
      transform: [{translateY: -10}],
      opacity: 0.75,
    },

    eyeIcon: {
      color: '#C084FC',
      fontSize: 18,
    },

    registerButton: {
      marginTop: 16,
      height: 56,
      width: '100%',
      borderRadius: 16,
      backgroundColor: '#7c3aed',

      shadowColor: '#a855f7',
      shadowOffset: {width: 0, height: 8},
      shadowOpacity: 0.45,
      shadowRadius: 16,
      elevation: 8,
    },

    linkContainer: {
      marginTop: 18,
      alignItems: 'center',
    },

    signInLink: {
      color: '#C084FC',
      fontSize: 15,
      fontWeight: '500',
    },
  });
}
