import { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useStyle } from './sign-up.styles.module';
import { Input } from '../../ui-component/input/input.component';
import { NavigationRef } from '../../navigation/navigation.hooks';
import { Button } from '../../ui-component/button/button.component';
import { AppSafeAreaView } from '../../ui-component/app-safe-area-view/app-safe-area-view.component';
import LinearGradient from 'react-native-linear-gradient';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppAlert } from '../../ui-component/app-alert/app-alert.component';
import React from 'react';
export function SignUp() {
    const styles = useStyle();
    const navigation = NavigationRef;
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertType, setAlertType] = useState('error');
    const handleSignUp = () => {
        // Проверка на пустые поля
        if (!email || !password) {
            setAlertMessage('Пожалуйста, заполните все поля');
            setAlertType('error');
            setAlertVisible(true);
            return;
        }
        // Проверка корректного email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setAlertMessage('Введите корректный email');
            setAlertType('error');
            setAlertVisible(true);
            return;
        }
        // Успешная регистрация
        setAlertMessage('Вход выполнен успешно!');
        setAlertType('success');
        setAlertVisible(true);
        setTimeout(() => {
            navigation.navigate('DrawerNavigator');
        }, 600);
    };
    return (React.createElement(AppSafeAreaView, null,
        React.createElement(LinearGradient, { colors: ['#0b0b16', '#102033', '#3a1c5a', '#050509'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 }, style: styles.gradient },
            React.createElement(KeyboardAwareScrollView, { contentContainerStyle: { flexGrow: 1 }, enableOnAndroid: true, extraScrollHeight: 10, keyboardOpeningTime: 0, showsVerticalScrollIndicator: false },
                React.createElement(View, { style: styles.container },
                    React.createElement(View, { style: styles.formContainer },
                        React.createElement(View, { style: styles.header },
                            React.createElement(Text, { style: styles.title }, "\u0412\u0445\u043E\u0434")),
                        React.createElement(View, { style: styles.inputWrapper },
                            React.createElement(Input, { label: "Email", value: email, onChangeText: setEmail, placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 email", type: "email", returnKeyType: "next", onSubmitEditing: () => { } })),
                        React.createElement(View, { style: styles.inputWrapper },
                            React.createElement(Input, { label: "\u041F\u0430\u0440\u043E\u043B\u044C", value: password, onChangeText: setPassword, placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C", type: "password", returnKeyType: "next", onSubmitEditing: () => { } })),
                        React.createElement(Button, { title: "\u0412\u043E\u0439\u0442\u0438", onPress: handleSignUp, size: "md", style: styles.signUpButton }),
                        React.createElement(TouchableOpacity, { style: styles.linkContainer, onPress: () => navigation.navigate('SignIn') },
                            React.createElement(Text, { style: styles.signInLink }, "\u0415\u0449\u0435 \u043D\u0435\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430? \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0439\u0442\u0435\u0441\u044C"))))),
            React.createElement(AppAlert, { visible: alertVisible, message: alertMessage, onClose: () => setAlertVisible(false), type: alertType, autoHide: true, duration: 2000 }))));
}
