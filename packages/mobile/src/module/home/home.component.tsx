import React, {useRef, useCallback} from 'react';
import {View, Text, TouchableOpacity, Animated} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {useStyle} from './home.styles.module';
import {Icon} from '../../ui-component/icon/icon.component';

type DrawerNav = DrawerNavigationProp<any>;

export function HomePage() {
  const styles = useStyle();
  const navigation = useNavigation<DrawerNav>();

  // 🔥 ANIMATION VALUES
  const headerY = useRef(new Animated.Value(-20)).current;
  const headerOpacity = useRef(new Animated.Value(0)).current;

  const mainCardY = useRef(new Animated.Value(30)).current;
  const mainCardOpacity = useRef(new Animated.Value(0)).current;

  const bottomY = useRef(new Animated.Value(40)).current;
  const bottomOpacity = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    useCallback(() => {
      // reset
      headerY.setValue(-20);
      headerOpacity.setValue(0);
      mainCardY.setValue(30);
      mainCardOpacity.setValue(0);
      bottomY.setValue(40);
      bottomOpacity.setValue(0);

      Animated.stagger(120, [
        Animated.parallel([
          Animated.spring(headerY, {
            toValue: 0,
            useNativeDriver: true,
            damping: 18,
            stiffness: 160,
          }),
          Animated.timing(headerOpacity, {
            toValue: 1,
            duration: 180,
            useNativeDriver: true,
          }),
        ]),

        Animated.parallel([
          Animated.spring(mainCardY, {
            toValue: 0,
            useNativeDriver: true,
            damping: 16,
            stiffness: 140,
          }),
          Animated.timing(mainCardOpacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
        ]),

        Animated.parallel([
          Animated.spring(bottomY, {
            toValue: 0,
            useNativeDriver: true,
            damping: 16,
            stiffness: 140,
          }),
          Animated.timing(bottomOpacity, {
            toValue: 1,
            duration: 220,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    }, []),
  );

  return (
    <LinearGradient
      colors={['#0b0b16', '#102033', '#3a1c5a', '#050509']}
      style={styles.gradient}>
      {/* HEADER */}
      <TouchableOpacity
        onPress={() => navigation.openDrawer()}
        hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
        style={styles.burger}>
        <Icon name="faBarsStaggered" size={24} color="#fff" />
      </TouchableOpacity>
      <Animated.View
        style={{
          transform: [{translateY: headerY}],
          opacity: headerOpacity,
        }}>
        <View style={styles.greetingTextWrapper}>
          <View style={styles.greetingText}>
            <Text style={styles.hello}>Привет, Ёсин! ⚡</Text>
            <Text style={styles.subtitle}>Давай достигнем целей сегодня</Text>
          </View>
          <View style={styles.avatar} />
        </View>
      </Animated.View>

      {/* MAIN CARD */}
      <Animated.View
        style={{
          transform: [{translateY: mainCardY}],
          opacity: mainCardOpacity,
        }}>
        <View style={styles.mainCard}>
          <View style={styles.mainTop}>
            <Text style={styles.cardLabel}>Заработано на этой неделе</Text>
            <View style={styles.lightning}>
              <Text style={styles.lightningText}>⚡</Text>
            </View>
          </View>

          <Text style={styles.amount}>$1,240</Text>

          <View style={styles.statsRow}>
            <View style={styles.smallCard}>
              <Text style={styles.smallLabel}>Активных проектов</Text>
              <Text style={styles.smallValue}>3</Text>
            </View>
            <View style={styles.smallCard}>
              <Text style={styles.smallLabel}>До цели недели</Text>
              <Text style={styles.smallValue}>$260</Text>
            </View>
          </View>

          <View style={styles.growth}>
            <Text style={styles.growthText}>
              +32% больше чем на прошлой неделе
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* BOTTOM */}
      <Animated.View
        style={{
          transform: [{translateY: bottomY}],
          opacity: bottomOpacity,
        }}>
        <View style={styles.bottomRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Дневная серия</Text>
            <Text style={styles.infoValue}>12 дней 🔥</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Заработано очков</Text>
            <Text style={styles.infoValue}>850 XP</Text>
          </View>
        </View>

        <View style={styles.flowHeader}>
          <Text style={styles.flowTitle}>Поток доходов</Text>
          <TouchableOpacity style={styles.weekBtn}>
            <Text style={styles.weekText}>Неделя</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.flowCard} />
      </Animated.View>
    </LinearGradient>
  );
}
