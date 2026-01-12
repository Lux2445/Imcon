import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useStyle } from './setting.styles.module';
import { Icon } from '../../ui-component/icon/icon.component';
import { useNavigation } from '@react-navigation/native';
export function SettingsScreen() {
    const styles = useStyle();
    const [pushEnabled, setPushEnabled] = useState(true);
    const [darkMode, setDarkMode] = useState(true);
    const navigation = useNavigation();
    return (React.createElement(LinearGradient, { colors: ['#0E0B1E', '#140F2D', '#1B123A'], style: styles.root },
        React.createElement(View, { style: styles.topBar },
            React.createElement(TouchableOpacity, { onPress: () => navigation, style: styles.burger },
                React.createElement(Icon, { name: "faBarsStaggered", size: 24, color: "#fff", onPress: () => navigation.openDrawer() }))),
        React.createElement(ScrollView, { showsVerticalScrollIndicator: false },
            React.createElement(View, { style: styles.settingTitle },
                React.createElement(Text, { style: styles.title }, "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438"),
                React.createElement(Icon, { name: "faGear", color: "#fff" })),
            React.createElement(Text, { style: styles.sectionLabel }, "\u0410\u041A\u041A\u0410\u0423\u041D\u0422"),
            React.createElement(View, { style: styles.card },
                React.createElement(SettingsItem, { title: "\u041B\u0438\u0447\u043D\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F", value: "\u0410\u043B\u0435\u043A\u0441 \u0414\u043E\u0443" }),
                React.createElement(Divider, null),
                React.createElement(SettingsItem, { title: "\u0421\u043F\u043E\u0441\u043E\u0431\u044B \u043E\u043F\u043B\u0430\u0442\u044B", value: "Visa **42" }),
                React.createElement(Divider, null),
                React.createElement(SettingsItem, { title: "\u0411\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0438 \u043F\u0440\u0438\u0432\u0430\u0442\u043D\u043E\u0441\u0442\u044C" })),
            React.createElement(Text, { style: styles.sectionLabel }, "\u041D\u0410\u0421\u0422\u0420\u041E\u0419\u041A\u0418"),
            React.createElement(View, { style: styles.card },
                React.createElement(SettingsItem, { title: "\u042F\u0437\u044B\u043A", value: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439" }),
                React.createElement(Divider, null),
                React.createElement(ToggleItem, { title: "Push-\u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F", value: pushEnabled, onChange: setPushEnabled }),
                React.createElement(Divider, null),
                React.createElement(ToggleItem, { title: "\u0422\u0435\u043C\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C", value: darkMode, onChange: setDarkMode })),
            React.createElement(Text, { style: styles.sectionLabel }, "\u041F\u041E\u0414\u0414\u0415\u0420\u0416\u041A\u0410"),
            React.createElement(View, { style: styles.card },
                React.createElement(SettingsItem, { title: "\u0426\u0435\u043D\u0442\u0440 \u043F\u043E\u043C\u043E\u0449\u0438" }),
                React.createElement(Divider, null)))));
}
/* ================= COMPONENTS ================= */
function SettingsItem({ title, value }) {
    const styles = useStyle();
    return (React.createElement(TouchableOpacity, { style: styles.row },
        React.createElement(Text, { style: styles.rowTitle }, title),
        React.createElement(View, { style: styles.rowRight },
            value && React.createElement(Text, { style: styles.rowValue }, value),
            React.createElement(Text, { style: styles.arrow }, "\u203A"))));
}
function ToggleItem({ title, value, onChange, }) {
    const styles = useStyle();
    return (React.createElement(View, { style: styles.row },
        React.createElement(Text, { style: styles.rowTitle }, title),
        React.createElement(Switch, { value: value, onValueChange: onChange, trackColor: { false: '#3F3F46', true: '#A855F7' }, thumbColor: "#FFFFFF" })));
}
function Divider() {
    const styles = useStyle();
    return React.createElement(View, { style: styles.divider });
}
