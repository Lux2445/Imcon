import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {DrawerContentScrollView} from '@react-navigation/drawer';
import {Icon, IconName} from '../../../ui-component/icon/icon.component';
import {useStyle} from './drawer-content.styles.module';
import {NavigationRef} from '../../../navigation/navigation.hooks';

const ROUTE_ICONS: Record<string, IconName> = {
  Главная: 'faHouse',
  Цели: 'faBullseye',
  Профиль: 'faUser',
  Настройки: 'faGear',
};

export function DrawerContent(props: any) {
  const styles = useStyle();
  const {state, navigation} = props;

  return (
    <LinearGradient
      colors={['#3A1C5A', '#102033', '#0B0B16', '#050509']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}
      style={styles.root}>
      <DrawerContentScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}>
        <View style={styles.userBlock}>
          <View style={styles.avatar} />

          <View style={styles.userInfo}>
            <Text style={styles.userName}>Алекс Доу</Text>

            <View style={styles.levelRow}>
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>Уровень 12</Text>
              </View>
              <Text style={styles.xp}>850 XP</Text>
            </View>

            <Text style={styles.progressLabel}>Прогресс до Ур. 13</Text>
            <View style={styles.progressTrack}>
              <LinearGradient
                colors={['#22D3EE', '#8B5CF6']}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={styles.progressFill}
              />
            </View>
          </View>
        </View>

        <View style={{marginTop: 24}}>
          {state.routes.map((route: any, index: number) => {
            const focused = state.index === index;
            const iconName = ROUTE_ICONS[route.name] ?? 'faCircle';

            return (
              <TouchableOpacity
                key={route.key}
                activeOpacity={0.8}
                onPress={() => navigation.navigate(route.name)}
                style={{marginVertical: 6}}>
                {focused ? (
                  <LinearGradient
                    colors={['#8d8d8dff', '#6D28D9']}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={styles.activeItem}>
                    <Icon name={iconName} size={18} color="#FFFFFF" />
                    <Text style={styles.activeText}>{route.name}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.item}>
                    <Icon name={iconName} size={18} color="#A5B4FC" />
                    <Text style={styles.itemText}>{route.name}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </DrawerContentScrollView>

      {/* LOGOUT */}
      <TouchableOpacity
        style={styles.logout}
        activeOpacity={0.7}
        onPress={() => NavigationRef.navigate('SignUp')}>
        <Icon name="faArrowRightFromBracket" size={16} color="#9CA3AF" />
        <Text style={styles.logoutText}>Выйти</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}
