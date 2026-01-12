import React from 'react';
import {View, Text, ScrollView, TouchableOpacity, Image} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useStyle} from './profile.styles.module';
import {Icon} from '../../ui-component/icon/icon.component';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigationProp} from '@react-navigation/drawer';

type DrawerNav = DrawerNavigationProp<any>;

export function ProfileScreen() {
  const styles = useStyle();
  const navigation = useNavigation<DrawerNav>();

  return (
    <LinearGradient
      colors={['#0E0B1E', '#140F2D', '#1B123A']}
      style={styles.root}>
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
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Профиль ✨</Text>
          <Text style={styles.subtitle}>Ваши достижения и прогресс</Text>
        </View>

        {/* AVATAR */}
        <View style={styles.avatarBlock}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{uri: 'https://i.pravatar.cc/150'}}
              style={styles.avatar}
            />
            <View style={styles.onlineDot} />
          </View>

          <Text style={styles.name}>Alex Johnson</Text>
          <Text style={styles.username}>@alex_j · Level 12</Text>
        </View>

        {/* STATS */}
        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>1,250</Text>
            <Text style={styles.statLabel}>FOLLOWERS</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>48</Text>
            <Text style={styles.statLabel}>BADGES</Text>
          </View>
        </View>

        {/* ORDERS */}
        <Text style={styles.sectionTitle}>История заказов</Text>

        <OrderItem
          title="UI дизайн мобильного приложения"
          price="$250"
          date="12 июня 2025"
          status="Выполнен"
        />

        <OrderItem
          title="Верстка лендинга"
          price="$180"
          date="28 мая 2025"
          status="Выполнен"
        />

        <OrderItem
          title="Редизайн логотипа"
          price="$90"
          date="10 мая 2025"
          status="Выполнен"
        />

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logout}>
          <Text style={styles.logoutText}>⎋ Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

/* ================= ORDER ITEM ================= */

type OrderProps = {
  title: string;
  price: string;
  date: string;
  status: string;
};

function OrderItem(props: OrderProps) {
  const styles = useStyle();

  return (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderTitle}>{props.title}</Text>
        <Text style={styles.orderPrice}>{props.price}</Text>
      </View>

      <View style={styles.orderFooter}>
        <Text style={styles.orderDate}>{props.date}</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{props.status}</Text>
        </View>
      </View>
    </View>
  );
}
