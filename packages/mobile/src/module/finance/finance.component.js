import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useStyle } from './finance.styles.module';
import { Icon } from '../../ui-component/icon/icon.component';
import { useNavigation } from '@react-navigation/native';
export function WalletScreen() {
    const styles = useStyle();
    const navigation = useNavigation();
    return (React.createElement(LinearGradient, { colors: ['#0E0B1E', '#140F2D', '#1B123A'], style: styles.container },
        React.createElement(ScrollView, { showsVerticalScrollIndicator: false },
            React.createElement(View, { style: styles.topBarWrapper },
                React.createElement(View, { style: styles.topBar },
                    React.createElement(TouchableOpacity, { onPress: () => navigation, style: styles.burger },
                        React.createElement(Icon, { name: "faBarsStaggered", size: 24, color: "#fff", onPress: () => navigation.openDrawer() }))),
                React.createElement(View, { style: styles.header },
                    React.createElement(Text, { style: styles.title }, "\u041C\u043E\u0439 \u043A\u043E\u0448\u0435\u043B\u0435\u043A \u2733"),
                    React.createElement(Text, { style: styles.subtitle }, "\u041E\u0442\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u0441\u0432\u043E\u0439 \u043F\u0443\u0442\u044C \u043A \u0431\u043E\u0433\u0430\u0442\u0441\u0442\u0432\u0443"))),
            React.createElement(View, { style: styles.balanceCard },
                React.createElement(View, { style: styles.balanceHeader },
                    React.createElement(Text, { style: styles.balanceLabel }, "\u041E\u0431\u0449\u0438\u0439 \u0431\u0430\u043B\u0430\u043D\u0441"),
                    React.createElement(View, { style: styles.walletIcon })),
                React.createElement(Text, { style: styles.balanceValue }, "$12,450.00"),
                React.createElement(View, { style: styles.balanceStats },
                    React.createElement(View, { style: styles.stat },
                        React.createElement(Text, { style: styles.statLabel }, "\u0414\u043E\u0445\u043E\u0434"),
                        React.createElement(Text, { style: styles.statIncome }, "$4,250")),
                    React.createElement(View, { style: styles.stat },
                        React.createElement(Text, { style: styles.statLabel }, "\u0420\u0430\u0441\u0445\u043E\u0434"),
                        React.createElement(Text, { style: styles.statExpense }, "$1,840")))),
            React.createElement(View, { style: styles.sectionHeader },
                React.createElement(Text, { style: styles.sectionTitle }, "\u0420\u0430\u0441\u0445\u043E\u0434\u044B"),
                React.createElement(TouchableOpacity, null,
                    React.createElement(Text, { style: styles.link }, "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043E\u0442\u0447\u0435\u0442"))),
            React.createElement(View, { style: styles.expensesCard },
                React.createElement(View, { style: styles.chartPlaceholder }),
                React.createElement(View, { style: styles.expenseList },
                    React.createElement(ExpenseItem, { color: "#FF7AB8", label: "\u0415\u0434\u0430", value: "$400" }),
                    React.createElement(ExpenseItem, { color: "#4E8CFF", label: "\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442", value: "$300" }),
                    React.createElement(ExpenseItem, { color: "#9D7BFF", label: "\u041F\u043E\u043A\u0443\u043F\u043A\u0438", value: "$300" }),
                    React.createElement(ExpenseItem, { color: "#3EF0B5", label: "\u0420\u0430\u0437\u0432\u043B.", value: "$200" }))),
            React.createElement(View, { style: styles.sectionHeader },
                React.createElement(Text, { style: styles.sectionTitle }, "\u0426\u0435\u043B\u0438 \u043D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u0438\u0439"),
                React.createElement(TouchableOpacity, { style: styles.plusButton },
                    React.createElement(Text, { style: styles.plusText }, "+"))),
            React.createElement(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false },
                React.createElement(GoalCard, { title: "\u041D\u043E\u0432\u044B\u0439 \u043D\u043E\u0443\u0442\u0431\u0443\u043A", current: "$1200", total: "$2000", progress: 0.6 }),
                React.createElement(GoalCard, { title: "\u041B\u0435\u0442\u043D\u044F\u044F \u043F\u043E\u0435\u0437\u0434\u043A\u0430", current: "$450", total: "$1000", progress: 0.45 })),
            React.createElement(View, { style: styles.banner },
                React.createElement(View, { style: styles.bannerIcon }),
                React.createElement(View, { style: styles.bannerText },
                    React.createElement(Text, { style: styles.bannerTitle }, "\u0427\u0435\u043B\u043B\u0435\u043D\u0434\u0436 \u0431\u0435\u0437 \u0442\u0440\u0430\u0442"),
                    React.createElement(Text, { style: styles.bannerSubtitle }, "\u0421\u044D\u043A\u043E\u043D\u043E\u043C\u044C\u0442\u0435 $50 \u043D\u0430 \u044D\u0442\u043E\u0439 \u043D\u0435\u0434\u0435\u043B\u0435, \u043E\u0442\u043A\u0430\u0437\u0430\u0432\u0448\u0438\u0441\u044C \u043E\u0442 \u043A\u043E\u0444\u0435")),
                React.createElement(TouchableOpacity, { style: styles.bannerButton },
                    React.createElement(Text, { style: styles.bannerButtonText }, "\u0423\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C"))))));
}
function ExpenseItem(props) {
    const styles = useStyle();
    return (React.createElement(View, { style: styles.expenseItem },
        React.createElement(View, { style: [styles.dot, { backgroundColor: props.color }] }),
        React.createElement(Text, { style: styles.expenseLabel }, props.label),
        React.createElement(Text, { style: styles.expenseValue }, props.value)));
}
function GoalCard(props) {
    const styles = useStyle();
    return (React.createElement(View, { style: styles.goalCard },
        React.createElement(Text, { style: styles.goalTitle }, props.title),
        React.createElement(Text, { style: styles.goalAmount },
            props.current,
            " / ",
            props.total),
        React.createElement(View, { style: styles.progressBar },
            React.createElement(View, { style: [styles.progressFill, { width: `${props.progress * 100}%` }] })),
        React.createElement(Text, { style: styles.progressText },
            Math.round(props.progress * 100),
            "%")));
}
