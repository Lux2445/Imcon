import React, {useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity, Image} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useStyle} from './community.styles.module';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import {useNavigation} from '@react-navigation/native';
import {Icon} from '../../ui-component/icon/icon.component';

type Tab = 'feed' | 'chats';
type DrawerNav = DrawerNavigationProp<any>;

export function CommunityScreen() {
  const styles = useStyle();
  const [tab, setTab] = useState<Tab>('feed');
  const navigation = useNavigation<DrawerNav>();

  return (
    <LinearGradient
      colors={['#0E0B1E', '#140F2D', '#1B123A']}
      style={styles.root}>
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation} style={styles.burger}>
            <Icon
              name="faBarsStaggered"
              size={24}
              color="#fff"
              onPress={() => navigation.openDrawer()}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.headerTitle}>
          <Text style={styles.title}>Сообщество</Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.icon}>
              <Icon name="faMagnifyingGlass" color="#fff" />
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ================= TABS ================= */}
      <View style={styles.tabs}>
        <TouchableOpacity
          onPress={() => setTab('feed')}
          style={[styles.tab, tab === 'feed' && styles.tabActive]}>
          <Text
            style={[styles.tabText, tab === 'feed' && styles.tabActiveText]}>
            Лента активности
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setTab('chats')}
          style={[styles.tab, tab === 'chats' && styles.tabActive]}>
          <Text
            style={[styles.tabText, tab === 'chats' && styles.tabActiveText]}>
            Чаты
          </Text>
        </TouchableOpacity>
      </View>

      {/* ================= CONTENT ================= */}
      <View style={styles.content}>
        {tab === 'feed' ? <Feed /> : <Chats />}
      </View>

      {/* ================= FAB ================= */}
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

/* ================= FEED ================= */

function Feed() {
  const styles = useStyle();

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Collaborators */}
      <View style={styles.block}>
        <View style={styles.blockHeader}>
          <Text style={styles.blockTitle}>Найти коллабораторов</Text>
          <TouchableOpacity>
            <Text style={styles.link}>Смотреть всех</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['Юзер 1', 'Юзер 2', 'Юзер 3', 'Юзер 4'].map(name => (
            <View key={name} style={styles.avatarItem}>
              <View style={styles.avatar} />
              <Text style={styles.avatarName}>{name}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Post */}
      <View style={styles.post}>
        <View style={styles.postHeader}>
          <View style={styles.postAvatar} />
          <View style={styles.postInfo}>
            <Text style={styles.postName}>Сара Дженкинс</Text>
            <Text style={styles.postTime}>2 часа назад</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.more}>⋯</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.postText}>
          Только что завершила свой первый фриланс-проект через Imkon! Так рада
          начать следующий. 🚀{'\n'}#фриланс #дизайн
        </Text>

        <Image
          source={{uri: 'https://picsum.photos/400/250'}}
          style={styles.postImage}
        />

        <View style={styles.postFooter}>
          <View style={styles.footerAction}>
            <Icon name="faHeart" variant="regular" color="#fff" />
            <Text style={styles.text}>24</Text>
          </View>
          <View style={styles.footerAction}>
            <Icon name="faMessage" variant="regular" color="#fff" />
            <Text style={styles.text}>5</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

/* ================= CHATS ================= */

function Chats() {
  const styles = useStyle();

  const chats = [
    {
      title: 'Команда дизайна',
      message: 'Привет, когда дедлайн?',
      time: '10:30',
      unread: 2,
    },
    {
      title: 'Алекс Смит',
      message: 'Спасибо за помощь!',
      time: 'Вчера',
    },
    {
      title: 'Проект Альфа',
      message: 'Встреча через 10 мин',
      time: 'Вчера',
    },
  ];

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      {chats.map(chat => (
        <TouchableOpacity key={chat.title} style={styles.chatCard}>
          <View style={styles.chatAvatar} />

          <View style={styles.chatContent}>
            <View style={styles.chatHeader}>
              <Text style={styles.chatTitle}>{chat.title}</Text>
              <Text style={styles.chatTime}>{chat.time}</Text>
            </View>
            <Text style={styles.chatMessage}>{chat.message}</Text>
          </View>

          {chat.unread && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{chat.unread}</Text>
            </View>
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
