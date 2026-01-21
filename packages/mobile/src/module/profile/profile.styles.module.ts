import {StyleSheet} from 'react-native';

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
    infoCard: {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    infoLabel: {
      color: '#ccc',
      fontSize: 14,
    },
    infoValue: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '500',
      textAlign: 'right',
    },
    skillRow: {
      marginBottom: 12,
    },
    sectionSubTitle: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
      marginBottom: 8,
    },
    skillTag: {
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      color: '#60A5FA',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      marginRight: 8,
      marginBottom: 4,
      fontSize: 12,
    },
    roleTag: {
      backgroundColor: 'rgba(34, 197, 94, 0.2)',
      color: '#4ADE80',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      marginRight: 8,
      marginBottom: 4,
      fontSize: 12,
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
    container: {
      flex: 1,
      padding: 16,
    },
    editButtons: {
      position: 'absolute',
      bottom: 20,
      left: 16,
      right: 16,
    },
    saveButtonsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    editButton: {
      flex: 1,
      marginHorizontal: 4,
    },
    editBtn: {
      color: '#EC4899',
      fontSize: 14,
      fontWeight: '600',
    },
    editAvatarBadge: {
      position: 'absolute',
      right: 0,
      bottom: 0,
      width: 26,
      height: 26,
      borderRadius: 13,
      backgroundColor: '#EC4899',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: '#0E0B1E',
    },
    input: {
      flex: 1,
      backgroundColor: 'rgba(255,255,255,0.08)',
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 8,
      color: '#FFFFFF',
      fontSize: 14,
    },
    skillsWrap: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    remove: {
      color: '#EF4444',
      fontSize: 14,
      marginLeft: 6,
      fontWeight: '700',
    },
    addSkill: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 12,
    },

    addBtn: {
      color: '#60A5FA',
      fontSize: 26,
      marginLeft: 12,
    },

    saveButton: {
      backgroundColor: '#4ade80', // Зелёный для сохранения
    },
    cancelButton: {
      backgroundColor: '#f87171', // Красный для отмены
    },
    tagsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: 8,
    },
    tagText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '500',
    },
    removeButton: {
      marginLeft: 6,
      padding: 2,
    },
    addSkillRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 12,
    },
    addInputContainer: {
      flex: 1,
      marginRight: 8,
    },
    addInput: {
      backgroundColor: 'rgba(255,255,255,0.1)',
    },
    addButton: {
      backgroundColor: '#3b82f6',
      width: 32,
      height: 32,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
    },
    editInput: {
      flex: 1,
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: 8,
      color: '#fff',
    },
    editInputContainer: {
      marginLeft: 8,
    },
  });
}
