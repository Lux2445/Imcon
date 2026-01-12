import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DrawerContent } from '../../module/drawer/drawer-content/drawer-content.component';
import { BottomTabs } from '../../module/bottom-tabs/bottom-tabs';
import { GoalsScreen } from '../../module/goals/goal.component';
import { ProfileScreen } from '../../module/profile/profile.component';
import { SettingsScreen } from '../../module/settings/setting.component';
const Drawer = createDrawerNavigator();
const Navigator = Drawer.Navigator;
const Screen = Drawer.Screen;
export function DrawerNavigator() {
    return (React.createElement(Navigator, { screenOptions: {
            headerShown: false,
            drawerStyle: {
                backgroundColor: 'transparent',
                width: 280,
            },
            drawerType: 'front',
            overlayColor: 'rgba(0,0,0,0.6)',
        }, drawerContent: props => React.createElement(DrawerContent, { ...props }) },
        React.createElement(Screen, { name: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F", component: BottomTabs }),
        React.createElement(Screen, { name: "\u0426\u0435\u043B\u0438", component: GoalsScreen }),
        React.createElement(Screen, { name: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C", component: ProfileScreen }),
        React.createElement(Screen, { name: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", component: SettingsScreen })));
}
