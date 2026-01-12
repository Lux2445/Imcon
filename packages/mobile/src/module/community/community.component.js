import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useStyle } from './community.styles.module';
import { useNavigation } from '@react-navigation/native';
import { Icon } from '../../ui-component/icon/icon.component';
export function CommunityScreen() {
    const styles = useStyle();
    const [tab, setTab] = useState('feed');
    const navigation = useNavigation();
    return (React.createElement(LinearGradient, { colors: ['#0E0B1E', '#140F2D', '#1B123A'], style: styles.root },
        React.createElement(View, { style: styles.header },
            React.createElement(View, { style: styles.topBar },
                React.createElement(TouchableOpacity, { onPress: () => navigation, style: styles.burger },
                    React.createElement(Icon, { name: "faBarsStaggered", size: 24, color: "#fff", onPress: () => navigation.openDrawer() }))),
            React.createElement(View, { style: styles.headerTitle },
                React.createElement(Text, { style: styles.title }, "\u0421\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u043E")),
            React.createElement(View, { style: styles.headerActions },
                React.createElement(TouchableOpacity, { style: styles.iconButton },
                    React.createElement(Text, { style: styles.icon },
                        React.createElement(Icon, { name: "faMagnifyingGlass", color: "#fff" }))))),
        React.createElement(View, { style: styles.tabs },
            React.createElement(TouchableOpacity, { onPress: () => setTab('feed'), style: [styles.tab, tab === 'feed' && styles.tabActive] },
                React.createElement(Text, { style: [styles.tabText, tab === 'feed' && styles.tabActiveText] }, "\u041B\u0435\u043D\u0442\u0430 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438")),
            React.createElement(TouchableOpacity, { onPress: () => setTab('chats'), style: [styles.tab, tab === 'chats' && styles.tabActive] },
                React.createElement(Text, { style: [styles.tabText, tab === 'chats' && styles.tabActiveText] }, "\u0427\u0430\u0442\u044B"))),
        React.createElement(View, { style: styles.content }, tab === 'feed' ? React.createElement(Feed, null) : React.createElement(Chats, null)),
        React.createElement(TouchableOpacity, { style: styles.fab },
            React.createElement(Text, { style: styles.fabIcon }, "\uFF0B"))));
}
/* ================= FEED ================= */
function Feed() {
    const styles = useStyle();
    return (React.createElement(ScrollView, { showsVerticalScrollIndicator: false },
        React.createElement(View, { style: styles.block },
            React.createElement(View, { style: styles.blockHeader },
                React.createElement(Text, { style: styles.blockTitle }, "\u041D\u0430\u0439\u0442\u0438 \u043A\u043E\u043B\u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u043E\u0432"),
                React.createElement(TouchableOpacity, null,
                    React.createElement(Text, { style: styles.link }, "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u0441\u0435\u0445"))),
            React.createElement(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false }, ['Юзер 1', 'Юзер 2', 'Юзер 3', 'Юзер 4'].map(name => (React.createElement(View, { key: name, style: styles.avatarItem },
                React.createElement(View, { style: styles.avatar }),
                React.createElement(Text, { style: styles.avatarName }, name)))))),
        React.createElement(View, { style: styles.post },
            React.createElement(View, { style: styles.postHeader },
                React.createElement(View, { style: styles.postAvatar }),
                React.createElement(View, { style: styles.postInfo },
                    React.createElement(Text, { style: styles.postName }, "\u0421\u0430\u0440\u0430 \u0414\u0436\u0435\u043D\u043A\u0438\u043D\u0441"),
                    React.createElement(Text, { style: styles.postTime }, "2 \u0447\u0430\u0441\u0430 \u043D\u0430\u0437\u0430\u0434")),
                React.createElement(TouchableOpacity, null,
                    React.createElement(Text, { style: styles.more }, "\u22EF"))),
            React.createElement(Text, { style: styles.postText },
                "\u0422\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043B\u0430 \u0441\u0432\u043E\u0439 \u043F\u0435\u0440\u0432\u044B\u0439 \u0444\u0440\u0438\u043B\u0430\u043D\u0441-\u043F\u0440\u043E\u0435\u043A\u0442 \u0447\u0435\u0440\u0435\u0437 Imkon! \u0422\u0430\u043A \u0440\u0430\u0434\u0430 \u043D\u0430\u0447\u0430\u0442\u044C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439. \uD83D\uDE80",
                '\n',
                "#\u0444\u0440\u0438\u043B\u0430\u043D\u0441 #\u0434\u0438\u0437\u0430\u0439\u043D"),
            React.createElement(Image, { source: { uri: 'https://picsum.photos/400/250' }, style: styles.postImage }),
            React.createElement(View, { style: styles.postFooter },
                React.createElement(View, { style: styles.footerAction },
                    React.createElement(Icon, { name: "faHeart", variant: "regular", color: "#fff" }),
                    React.createElement(Text, { style: styles.text }, "24")),
                React.createElement(View, { style: styles.footerAction },
                    React.createElement(Icon, { name: "faMessage", variant: "regular", color: "#fff" }),
                    React.createElement(Text, { style: styles.text }, "5"))))));
}
/* ================= CHATS ================= */
function Chats() {
    const styles = useStyle();
    const chats = [
        {
            title: 'Команда дизайна',
            message: 'Привет, когда дедлайн?',
            time: '10:30',
            unread: 2,
        },
        {
            title: 'Алекс Смит',
            message: 'Спасибо за помощь!',
            time: 'Вчера',
        },
        {
            title: 'Проект Альфа',
            message: 'Встреча через 10 мин',
            time: 'Вчера',
        },
    ];
    return (React.createElement(ScrollView, { showsVerticalScrollIndicator: false }, chats.map(chat => (React.createElement(TouchableOpacity, { key: chat.title, style: styles.chatCard },
        React.createElement(View, { style: styles.chatAvatar }),
        React.createElement(View, { style: styles.chatContent },
            React.createElement(View, { style: styles.chatHeader },
                React.createElement(Text, { style: styles.chatTitle }, chat.title),
                React.createElement(Text, { style: styles.chatTime }, chat.time)),
            React.createElement(Text, { style: styles.chatMessage }, chat.message)),
        chat.unread && (React.createElement(View, { style: styles.unreadBadge },
            React.createElement(Text, { style: styles.unreadText }, chat.unread))))))));
}
