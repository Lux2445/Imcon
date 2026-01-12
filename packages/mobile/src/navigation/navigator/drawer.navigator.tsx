import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';

import {DrawerContent} from '../../module/drawer/drawer-content/drawer-content.component';
import {BottomTabs} from '../../module/bottom-tabs/bottom-tabs';
import {GoalsScreen} from '../../module/goals/goal.component';
import {ProfileScreen} from '../../module/profile/profile.component';
import {SettingsScreen} from '../../module/settings/setting.component';

const Drawer = createDrawerNavigator();
const Navigator = Drawer.Navigator;
const Screen = Drawer.Screen;

export function DrawerNavigator() {
  return (
    <Navigator
      screenOptions={{
        headerShown: false,

        drawerStyle: {
          backgroundColor: 'transparent',
          width: 280,
        },

        drawerType: 'front',
        overlayColor: 'rgba(0,0,0,0.6)',
      }}
      drawerContent={props => <DrawerContent {...props} />}>
      <Screen name="Главная" component={BottomTabs} />

      <Screen name="Цели" component={GoalsScreen} />

      <Screen name="Профиль" component={ProfileScreen} />

      <Screen name="Настройки" component={SettingsScreen} />
    </Navigator>
  );
}
