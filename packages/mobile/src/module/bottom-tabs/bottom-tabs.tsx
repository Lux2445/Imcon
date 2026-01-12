import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Text,
  TouchableOpacity,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import {HomePage} from '../home/home.component';
import {FindJobScreen} from '../job/job.component';
import {WalletScreen} from '../finance/finance.component';
import {CommunityScreen} from '../community/community.component';
import {Icon, IconName} from '../../ui-component/icon/icon.component';

const SCREEN_WIDTH = Dimensions.get('window').width;
const TAB_BAR_HEIGHT = 70;
const TAB_WIDTH = SCREEN_WIDTH / 4; // Ширина одной вкладки (4 вкладки)
const INDICATOR_HEIGHT = 3; // Высота индикатора

interface TabItem {
  name: string;
  label: string;
  icon: IconName;
  screen: React.ReactNode;
}

const tabs: TabItem[] = [
  {
    name: 'Home',
    label: 'Главная',
    icon: 'faHouse',
    screen: <HomePage key="Home" />,
  },
  {
    name: 'Work',
    label: 'Работа',
    icon: 'faBriefcase',
    screen: <FindJobScreen key="Work" />,
  },
  {
    name: 'Finance',
    label: 'Финансы',
    icon: 'faDollarSign',
    screen: <WalletScreen key="Finance" />,
  },
  {
    name: 'Community',
    label: 'Сообщество',
    icon: 'faUsers',
    screen: <CommunityScreen key="Community" />,
  },
];

export function BottomTabs(): React.ReactNode {
  const [currentIndex, setCurrentIndex] = useState(0);
  const animIndex = useSharedValue(0);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{translateX: animIndex.value * TAB_WIDTH}],
  }));

  const onTabPress = (index: number) => {
    setCurrentIndex(index);
    animIndex.value = withSpring(index, {stiffness: 180, damping: 18});
  };

  return (
    <View style={{flex: 1, backgroundColor: '#0B0B16'}}>
      <View style={{flex: 1}}>
        {tabs.map((tab, index) => {
          const style = useAnimatedStyle(() => ({
            transform: [{translateX: (index - animIndex.value) * SCREEN_WIDTH}],
          }));

          return (
            <Animated.View
              key={tab.name}
              style={[
                style,
                {
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: SCREEN_WIDTH,
                  height: '100%',
                },
              ]}>
              {tab.screen}
            </Animated.View>
          );
        })}
      </View>

      <View style={styles.tabBar}>
        <Animated.View style={[styles.indicator, indicatorStyle]} />

        {tabs.map((tab, i) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.tabItem}
            activeOpacity={0.7}
            onPress={() => onTabPress(i)}
            // Фикс: Добавляем hitSlop для увеличения зоны клика (на весь блок)
            hitSlop={{top: 20, bottom: 20, left: 0, right: 0}}>
            <Icon
              name={tab.icon}
              size={currentIndex === i ? 22 : 20}
              color={currentIndex === i ? '#E879F9' : '#6B7280'}
            />
            <Text
              style={[
                styles.tabLabel,
                {color: currentIndex === i ? '#E879F9' : '#6B7280'},
              ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: TAB_BAR_HEIGHT,
    backgroundColor: '#0B0B16',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    position: 'relative', // Для абсолютного позиционирования индикатора
  },
  indicator: {
    position: 'absolute',
    top: 0, // Сверху tabBar
    left: 0,
    width: TAB_WIDTH, // Размером с блок вкладки
    height: INDICATOR_HEIGHT,
    backgroundColor: '#E879F9', // Цвет активной вкладки
  },
  tabItem: {
    flex: 1, // Полный блок для клика
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 2,
  },
});
