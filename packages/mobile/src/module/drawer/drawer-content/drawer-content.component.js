import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Icon } from '../../../ui-component/icon/icon.component';
import { useStyle } from './drawer-content.styles.module';
import { NavigationRef } from '../../../navigation/navigation.hooks';
const ROUTE_ICONS = {
    Главная: 'faHouse',
    Цели: 'faBullseye',
    Профиль: 'faUser',
    Настройки: 'faGear',
};
export function DrawerContent(props) {
    const styles = useStyle();
    const { state, navigation } = props;
    return (React.createElement(LinearGradient, { colors: ['#3A1C5A', '#102033', '#0B0B16', '#050509'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 }, style: styles.root },
        React.createElement(DrawerContentScrollView, { showsVerticalScrollIndicator: false, contentContainerStyle: styles.container },
            React.createElement(View, { style: styles.userBlock },
                React.createElement(View, { style: styles.avatar }),
                React.createElement(View, { style: styles.userInfo },
                    React.createElement(Text, { style: styles.userName }, "\u0410\u043B\u0435\u043A\u0441 \u0414\u043E\u0443"),
                    React.createElement(View, { style: styles.levelRow },
                        React.createElement(View, { style: styles.levelBadge },
                            React.createElement(Text, { style: styles.levelText }, "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 12")),
                        React.createElement(Text, { style: styles.xp }, "850 XP")),
                    React.createElement(Text, { style: styles.progressLabel }, "\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0434\u043E \u0423\u0440. 13"),
                    React.createElement(View, { style: styles.progressTrack },
                        React.createElement(LinearGradient, { colors: ['#22D3EE', '#8B5CF6'], start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, style: styles.progressFill })))),
            React.createElement(View, { style: { marginTop: 24 } }, state.routes.map((route, index) => {
                const focused = state.index === index;
                const iconName = ROUTE_ICONS[route.name] ?? 'faCircle';
                return (React.createElement(TouchableOpacity, { key: route.key, activeOpacity: 0.8, onPress: () => navigation.navigate(route.name), style: { marginVertical: 6 } }, focused ? (React.createElement(LinearGradient, { colors: ['#8d8d8dff', '#6D28D9'], start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, style: styles.activeItem },
                    React.createElement(Icon, { name: iconName, size: 18, color: "#FFFFFF" }),
                    React.createElement(Text, { style: styles.activeText }, route.name))) : (React.createElement(View, { style: styles.item },
                    React.createElement(Icon, { name: iconName, size: 18, color: "#A5B4FC" }),
                    React.createElement(Text, { style: styles.itemText }, route.name)))));
            }))),
        React.createElement(TouchableOpacity, { style: styles.logout, activeOpacity: 0.7, onPress: () => NavigationRef.navigate('SignUp') },
            React.createElement(Icon, { name: "faArrowRightFromBracket", size: 16, color: "#9CA3AF" }),
            React.createElement(Text, { style: styles.logoutText }, "\u0412\u044B\u0439\u0442\u0438"))));
}
