import React, { useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useStyle } from './home.styles.module';
import { Icon } from '../../ui-component/icon/icon.component';
export function HomePage() {
    const styles = useStyle();
    const navigation = useNavigation();
    // 🔥 ANIMATION VALUES
    const headerY = useRef(new Animated.Value(-20)).current;
    const headerOpacity = useRef(new Animated.Value(0)).current;
    const mainCardY = useRef(new Animated.Value(30)).current;
    const mainCardOpacity = useRef(new Animated.Value(0)).current;
    const bottomY = useRef(new Animated.Value(40)).current;
    const bottomOpacity = useRef(new Animated.Value(0)).current;
    useFocusEffect(useCallback(() => {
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
    }, []));
    return (React.createElement(LinearGradient, { colors: ['#0b0b16', '#102033', '#3a1c5a', '#050509'], style: styles.gradient },
        React.createElement(TouchableOpacity, { onPress: () => navigation.openDrawer(), hitSlop: { top: 10, bottom: 10, left: 10, right: 10 }, style: styles.burger },
            React.createElement(Icon, { name: "faBarsStaggered", size: 24, color: "#fff" })),
        React.createElement(Animated.View, { style: {
                transform: [{ translateY: headerY }],
                opacity: headerOpacity,
            } },
            React.createElement(View, { style: styles.greetingTextWrapper },
                React.createElement(View, { style: styles.greetingText },
                    React.createElement(Text, { style: styles.hello }, "\u041F\u0440\u0438\u0432\u0435\u0442, \u0401\u0441\u0438\u043D! \u26A1"),
                    React.createElement(Text, { style: styles.subtitle }, "\u0414\u0430\u0432\u0430\u0439 \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0435\u043C \u0446\u0435\u043B\u0435\u0439 \u0441\u0435\u0433\u043E\u0434\u043D\u044F")),
                React.createElement(View, { style: styles.avatar }))),
        React.createElement(Animated.View, { style: {
                transform: [{ translateY: mainCardY }],
                opacity: mainCardOpacity,
            } },
            React.createElement(View, { style: styles.mainCard },
                React.createElement(View, { style: styles.mainTop },
                    React.createElement(Text, { style: styles.cardLabel }, "\u0417\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E \u043D\u0430 \u044D\u0442\u043E\u0439 \u043D\u0435\u0434\u0435\u043B\u0435"),
                    React.createElement(View, { style: styles.lightning },
                        React.createElement(Text, { style: styles.lightningText }, "\u26A1"))),
                React.createElement(Text, { style: styles.amount }, "$1,240"),
                React.createElement(View, { style: styles.statsRow },
                    React.createElement(View, { style: styles.smallCard },
                        React.createElement(Text, { style: styles.smallLabel }, "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432"),
                        React.createElement(Text, { style: styles.smallValue }, "3")),
                    React.createElement(View, { style: styles.smallCard },
                        React.createElement(Text, { style: styles.smallLabel }, "\u0414\u043E \u0446\u0435\u043B\u0438 \u043D\u0435\u0434\u0435\u043B\u0438"),
                        React.createElement(Text, { style: styles.smallValue }, "$260"))),
                React.createElement(View, { style: styles.growth },
                    React.createElement(Text, { style: styles.growthText }, "+32% \u0431\u043E\u043B\u044C\u0448\u0435 \u0447\u0435\u043C \u043D\u0430 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u043D\u0435\u0434\u0435\u043B\u0435")))),
        React.createElement(Animated.View, { style: {
                transform: [{ translateY: bottomY }],
                opacity: bottomOpacity,
            } },
            React.createElement(View, { style: styles.bottomRow },
                React.createElement(View, { style: styles.infoCard },
                    React.createElement(Text, { style: styles.infoLabel }, "\u0414\u043D\u0435\u0432\u043D\u0430\u044F \u0441\u0435\u0440\u0438\u044F"),
                    React.createElement(Text, { style: styles.infoValue }, "12 \u0434\u043D\u0435\u0439 \uD83D\uDD25")),
                React.createElement(View, { style: styles.infoCard },
                    React.createElement(Text, { style: styles.infoLabel }, "\u0417\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E \u043E\u0447\u043A\u043E\u0432"),
                    React.createElement(Text, { style: styles.infoValue }, "850 XP"))),
            React.createElement(View, { style: styles.flowHeader },
                React.createElement(Text, { style: styles.flowTitle }, "\u041F\u043E\u0442\u043E\u043A \u0434\u043E\u0445\u043E\u0434\u043E\u0432"),
                React.createElement(TouchableOpacity, { style: styles.weekBtn },
                    React.createElement(Text, { style: styles.weekText }, "\u041D\u0435\u0434\u0435\u043B\u044F"))),
            React.createElement(View, { style: styles.flowCard }))));
}
