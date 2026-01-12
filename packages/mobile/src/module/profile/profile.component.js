import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useStyle } from './profile.styles.module';
import { Icon } from '../../ui-component/icon/icon.component';
import { useNavigation } from '@react-navigation/native';
export function ProfileScreen() {
    const styles = useStyle();
    const navigation = useNavigation();
    return (React.createElement(LinearGradient, { colors: ['#0E0B1E', '#140F2D', '#1B123A'], style: styles.root },
        React.createElement(View, { style: styles.topBar },
            React.createElement(TouchableOpacity, { onPress: () => navigation, style: styles.burger },
                React.createElement(Icon, { name: "faBarsStaggered", size: 24, color: "#fff", onPress: () => navigation.openDrawer() }))),
        React.createElement(ScrollView, { showsVerticalScrollIndicator: false },
            React.createElement(View, { style: styles.header },
                React.createElement(Text, { style: styles.title }, "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u2728"),
                React.createElement(Text, { style: styles.subtitle }, "\u0412\u0430\u0448\u0438 \u0434\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F \u0438 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441")),
            React.createElement(View, { style: styles.avatarBlock },
                React.createElement(View, { style: styles.avatarWrapper },
                    React.createElement(Image, { source: { uri: 'https://i.pravatar.cc/150' }, style: styles.avatar }),
                    React.createElement(View, { style: styles.onlineDot })),
                React.createElement(Text, { style: styles.name }, "Alex Johnson"),
                React.createElement(Text, { style: styles.username }, "@alex_j \u00B7 Level 12")),
            React.createElement(View, { style: styles.stats },
                React.createElement(View, { style: styles.statCard },
                    React.createElement(Text, { style: styles.statValue }, "1,250"),
                    React.createElement(Text, { style: styles.statLabel }, "FOLLOWERS")),
                React.createElement(View, { style: styles.statCard },
                    React.createElement(Text, { style: styles.statValue }, "48"),
                    React.createElement(Text, { style: styles.statLabel }, "BADGES"))),
            React.createElement(Text, { style: styles.sectionTitle }, "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0437\u0430\u043A\u0430\u0437\u043E\u0432"),
            React.createElement(OrderItem, { title: "UI \u0434\u0438\u0437\u0430\u0439\u043D \u043C\u043E\u0431\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F", price: "$250", date: "12 \u0438\u044E\u043D\u044F 2025", status: "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D" }),
            React.createElement(OrderItem, { title: "\u0412\u0435\u0440\u0441\u0442\u043A\u0430 \u043B\u0435\u043D\u0434\u0438\u043D\u0433\u0430", price: "$180", date: "28 \u043C\u0430\u044F 2025", status: "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D" }),
            React.createElement(OrderItem, { title: "\u0420\u0435\u0434\u0438\u0437\u0430\u0439\u043D \u043B\u043E\u0433\u043E\u0442\u0438\u043F\u0430", price: "$90", date: "10 \u043C\u0430\u044F 2025", status: "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D" }),
            React.createElement(TouchableOpacity, { style: styles.logout },
                React.createElement(Text, { style: styles.logoutText }, "\u238B Log Out")))));
}
function OrderItem(props) {
    const styles = useStyle();
    return (React.createElement(View, { style: styles.orderCard },
        React.createElement(View, { style: styles.orderHeader },
            React.createElement(Text, { style: styles.orderTitle }, props.title),
            React.createElement(Text, { style: styles.orderPrice }, props.price)),
        React.createElement(View, { style: styles.orderFooter },
            React.createElement(Text, { style: styles.orderDate }, props.date),
            React.createElement(View, { style: styles.statusBadge },
                React.createElement(Text, { style: styles.statusText }, props.status)))));
}
