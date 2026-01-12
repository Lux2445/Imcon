import {StyleSheet} from 'react-native';

export function useStyle() {
  return StyleSheet.create({
    root: {flex: 1, paddingHorizontal: 16, paddingTop: 46},
    content: {flex: 1},

    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    menuButton: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: '#1F1B3A',
      alignItems: 'center',
      justifyContent: 'center',
    },
    menuIcon: {color: '#FFF', fontSize: 18},
    headerTitle: {flexDirection: 'row', alignItems: 'center', gap: 8},
    title: {color: '#F43F5E', fontSize: 20, fontWeight: '700'},
    liveDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: '#F43F5E',
    },
    headerActions: {flexDirection: 'row', gap: 10},
    iconButton: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: '#1F1B3A',
      alignItems: 'center',
      justifyContent: 'center',
    },
    icon: {color: '#FFF'},
    badge: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: '#EF4444',
    },

    tabs: {
      flexDirection: 'row',
      backgroundColor: '#1F1B3A',
      borderRadius: 16,
      padding: 4,
      marginBottom: 16,
    },
    tab: {flex: 1, alignItems: 'center', paddingVertical: 12},
    tabText: {color: '#9CA3AF'},
    tabActive: {backgroundColor: '#EC4899', borderRadius: 12},
    tabActiveText: {color: '#FFF', fontWeight: '700'},

    block: {
      backgroundColor: '#1F1B3A',
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
    },
    blockHeader: {flexDirection: 'row', justifyContent: 'space-between'},
    blockTitle: {color: '#FFF', fontWeight: '700'},
    link: {color: '#7C3AED'},
    avatarItem: {alignItems: 'center', marginRight: 14},
    avatar: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: '#7C3AED',
    },
    avatarName: {color: '#9CA3AF', fontSize: 12},

    post: {
      backgroundColor: '#1F1B3A',
      borderRadius: 16,
      padding: 16,
      marginBottom: 80,
    },
    postHeader: {flexDirection: 'row', alignItems: 'center'},
    postAvatar: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: '#F97316',
      marginRight: 10,
    },
    postInfo: {
      flex: 1,
    },
    postName: {
      color: '#FFF',
      fontWeight: '700',
    },
    postTime: {
      color: '#9CA3AF',
      fontSize: 12,
    },
    more: {
      color: '#9CA3AF',
      fontSize: 22,
    },
    postText: {
      color: '#E5E7EB',
      marginVertical: 12,
    },
    postImage: {
      width: '100%',
      height: 180,
      borderRadius: 12,
    },
    postFooter: {
      flexDirection: 'row',
      gap: 20,
      marginTop: 12,
    },
    footerAction: {
      color: '#fff',
      alignItems: 'center',
      display: 'flex',
      justifyContent: 'center',
      flexDirection: 'row',
      gap: 5,
    },

    text: {
      color: '#fff',
    },

    chatCard: {
      flexDirection: 'row',
      backgroundColor: '#1F1B3A',
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      alignItems: 'center',
    },
    chatAvatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: '#22C55E',
      marginRight: 12,
    },
    chatContent: {flex: 1},
    chatHeader: {flexDirection: 'row', justifyContent: 'space-between'},
    chatTitle: {color: '#FFF', fontWeight: '700'},
    chatTime: {color: '#9CA3AF', fontSize: 12},
    chatMessage: {color: '#9CA3AF'},
    unreadBadge: {
      minWidth: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: '#EC4899',
      alignItems: 'center',
      justifyContent: 'center',
    },
    unreadText: {color: '#FFF', fontSize: 12, fontWeight: '700'},

    fab: {
      position: 'absolute',
      right: 20,
      bottom: 24,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: '#EC4899',
      alignItems: 'center',
      justifyContent: 'center',
    },
    fabIcon: {color: '#FFF', fontSize: 28},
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
}
