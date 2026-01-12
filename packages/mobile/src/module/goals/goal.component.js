import React from 'react';
import { View, Text, ScrollView, Pressable, TouchableOpacity, } from 'react-native';
import { useStyle } from './goal.styles.module';
import { Icon } from '../../ui-component/icon/icon.component';
import { useNavigation } from '@react-navigation/native';
export function GoalsScreen() {
    const styles = useStyle();
    const navigation = useNavigation();
    return (React.createElement(ScrollView, { style: styles.root, contentContainerStyle: styles.content },
        React.createElement(View, { style: styles.topBar },
            React.createElement(TouchableOpacity, { onPress: () => navigation, style: styles.burger },
                React.createElement(Icon, { name: "faBarsStaggered", size: 24, color: "#fff", onPress: () => navigation.openDrawer() }))),
        React.createElement(View, { style: styles.header },
            React.createElement(View, null,
                React.createElement(View, { style: styles.goalLevel },
                    React.createElement(Text, { style: styles.title }, "\u0426\u0435\u043B\u0438 \u270A"),
                    React.createElement(View, { style: styles.level },
                        React.createElement(Icon, { name: "faTrophy", size: 14, color: "#FFD54F" }),
                        React.createElement(Text, { style: styles.levelText }, "\u0423\u0440. 12"))),
                React.createElement(Text, { style: styles.subtitle }, "\u041E\u0441\u0442\u0430\u0432\u0430\u0439\u0442\u0435\u0441\u044C \u0441\u0444\u043E\u043A\u0443\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u043C\u0438 \u0438 \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0439\u0442\u0435"))),
        React.createElement(View, { style: styles.card },
            React.createElement(View, { style: styles.cardHeader },
                React.createElement(Text, { style: styles.cardTitle }, "\u041D\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0447\u0435\u043B\u043B\u0435\u043D\u0434\u0436"),
                React.createElement(View, { style: styles.badge },
                    React.createElement(Text, { style: styles.badgeText }, "\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C 3 \u0434\u043D\u044F"))),
            React.createElement(Text, { style: styles.cardDescription }, "\u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u0435 5 \u043C\u0438\u043A\u0440\u043E-\u0437\u0430\u0434\u0430\u0447, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u0431\u0435\u0439\u0434\u0436 \"\u0422\u0440\u0443\u0434\u044F\u0433\u0430\" \u0438 500 XP."),
            React.createElement(Text, { style: styles.progressLabel }, "Progress"),
            React.createElement(View, { style: styles.progressBar },
                React.createElement(View, { style: styles.progressFill }))),
        React.createElement(View, { style: styles.sectionHeader },
            React.createElement(Text, { style: styles.sectionTitle }, "\u041F\u043B\u0430\u043D \u043D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F"),
            React.createElement(Pressable, { style: styles.addBtn },
                React.createElement(Icon, { name: "faPlus", size: 16, color: "#fff" }))),
        React.createElement(Task, { title: "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u043A\u0443\u0440\u0441 UI \u0434\u0438\u0437\u0430\u0439\u043D\u0430" }),
        React.createElement(Task, { title: "\u041D\u0430\u043A\u043E\u043F\u0438\u0442\u044C $50 \u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0435", done: true }),
        React.createElement(Task, { title: "\u041E\u0442\u043A\u043B\u0438\u043A\u043D\u0443\u0442\u044C\u0441\u044F \u043D\u0430 3 \u043F\u0440\u043E\u0435\u043A\u0442\u0430" }),
        React.createElement(Task, { title: "\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043A\u043D\u0438\u0433\u0443 \u043E \u0444\u0438\u043D\u0430\u043D\u0441\u0430\u0445" }),
        React.createElement(Text, { style: styles.sectionTitle }, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0431\u0435\u0439\u0434\u0436\u0438"),
        React.createElement(View, { style: styles.badges },
            React.createElement(Badge, { title: "\u041F\u0415\u0420\u0412\u042B\u0415 $100", icon: "faSackDollar" }),
            React.createElement(Badge, { title: "\u0420\u0410\u041D\u041D\u042F\u042F \u041F\u0422\u0410\u0428\u041A\u0410", icon: "faSun" }),
            React.createElement(Badge, { title: "\u0422\u041E\u041F \u0420\u0415\u0419\u0422\u0418\u041D\u0413", icon: "faStar" }))));
}
function Task({ title, done }) {
    const s = useStyle();
    return (React.createElement(View, { style: s.task },
        React.createElement(View, { style: [s.checkbox, done && s.checkboxDone] }, done && React.createElement(Icon, { name: "faCheck", size: 12, color: "#fff" })),
        React.createElement(Text, { style: [s.taskText, done && s.taskTextDone] }, title)));
}
function Badge({ title, icon }) {
    const s = useStyle();
    return (React.createElement(View, { style: s.badgeCard },
        React.createElement(Icon, { name: icon, size: 22, color: "#FFD54F" }),
        React.createElement(Text, { style: s.badgeTitle }, title)));
}
