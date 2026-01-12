import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useStyle } from './job.styles.module';
import { Icon } from '../../ui-component/icon/icon.component';
import { useNavigation } from '@react-navigation/native';
export function FindJobScreen() {
    const styles = useStyle();
    const navigation = useNavigation();
    return (React.createElement(LinearGradient, { colors: ['#0b0b16', '#102033', '#3a1c5a', '#050509'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 }, style: styles.container },
        React.createElement(View, { style: styles.topBarWrapper },
            React.createElement(View, { style: styles.topBar },
                React.createElement(TouchableOpacity, { onPress: () => navigation, style: styles.burger },
                    React.createElement(Icon, { name: "faBarsStaggered", size: 24, color: "#fff", onPress: () => navigation.openDrawer() }))),
            React.createElement(View, { style: styles.header },
                React.createElement(Text, { style: styles.title }, "\u041D\u0430\u0439\u0442\u0438 \u0440\u0430\u0431\u043E\u0442\u0443 \uD83D\uDCBC"),
                React.createElement(Text, { style: styles.subtitle }, "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0438 \u043F\u043E\u0434\u043E\u0431\u0440\u0430\u043D\u044B \u0434\u043B\u044F \u0432\u0430\u0441"))),
        React.createElement(View, { style: styles.searchWrapper },
            React.createElement(TextInput, { placeholder: "\u041F\u043E\u0438\u0441\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432, \u043D\u0430\u0432\u044B\u043A\u043E\u0432...", placeholderTextColor: "#8A88A8", style: styles.searchInput })),
        React.createElement(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false, style: styles.filters },
            React.createElement(TouchableOpacity, { style: [styles.filterChip, styles.filterChipActive] },
                React.createElement(Text, { style: styles.filterTextActive }, "\u0412\u0441\u0435")),
            React.createElement(TouchableOpacity, { style: styles.filterChip },
                React.createElement(Text, { style: styles.filterText }, "\u041E\u043D\u043B\u0430\u0439\u043D")),
            React.createElement(TouchableOpacity, { style: styles.filterChip },
                React.createElement(Text, { style: styles.filterText }, "\u041E\u0444\u0444\u043B\u0430\u0439\u043D")),
            React.createElement(TouchableOpacity, { style: styles.filterChip },
                React.createElement(Text, { style: styles.filterText }, "\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u043E\u043F\u043B\u0430\u0442\u0430"))),
        React.createElement(ScrollView, { showsVerticalScrollIndicator: false },
            React.createElement(JobCard, { tag: "\u041E\u041D\u041B\u0410\u0419\u041D", tagColor: "#7C5CFF", price: "$250", rating: "4.8", title: "UI \u0434\u0438\u0437\u0430\u0439\u043D \u0434\u043B\u044F \u0441\u0442\u0430\u0440\u0442\u0430\u043F\u0430", chips: ['Figma', 'UI/UX'], footerLeft: "\u0423\u0434\u0430\u043B\u0435\u043D\u043D\u043E", footerRight: "\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C 2 \u0434\u043D\u044F" }),
            React.createElement(JobCard, { tag: "\u041E\u0424\u0424\u041B\u0410\u0419\u041D", tagColor: "#FF9F43", price: "$15/\u0447\u0430\u0441", rating: "4.5", title: "\u041F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \u0432 \u043A\u043E\u0444\u0435\u0439\u043D\u0435", chips: ['Сервис', 'Бариста'], footerLeft: "\u0443\u043B. \u0413\u043B\u0430\u0432\u043D\u0430\u044F 123", footerRight: "\u0417\u0430\u0432\u0442\u0440\u0430, 14:00" }),
            React.createElement(JobCard, { tag: "\u041E\u041D\u041B\u0410\u0419\u041D", tagColor: "#7C5CFF", price: "$50", rating: "5", title: "\u041F\u0435\u0440\u0435\u0432\u043E\u0434 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432", chips: ['Английский', 'Испанский'], footerLeft: "\u0423\u0434\u0430\u043B\u0435\u043D\u043D\u043E", footerRight: "\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C 5 \u0434\u043D\u0435\u0439" }))));
}
function JobCard(props) {
    const styles = useStyle();
    return (React.createElement(View, { style: styles.card },
        React.createElement(View, { style: styles.cardHeader },
            React.createElement(View, { style: [styles.tag, { backgroundColor: props.tagColor }] },
                React.createElement(Text, { style: styles.tagText }, props.tag)),
            React.createElement(View, { style: styles.priceWrapper },
                React.createElement(Text, { style: styles.price }, props.price),
                React.createElement(Text, { style: styles.rating },
                    "\u2B50 ",
                    props.rating))),
        React.createElement(Text, { style: styles.cardTitle }, props.title),
        React.createElement(View, { style: styles.chips }, props.chips.map(chip => (React.createElement(View, { key: chip, style: styles.chip },
            React.createElement(Text, { style: styles.chipText }, chip))))),
        React.createElement(View, { style: styles.cardFooter },
            React.createElement(Text, { style: styles.footerText }, props.footerLeft),
            React.createElement(Text, { style: styles.footerTime }, props.footerRight))));
}
