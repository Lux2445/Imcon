import { useState, useRef } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useStyle } from './sign-in.styles.module';
import { Input } from '../../ui-component/input/input.component';
import { NavigationRef } from '../../navigation/navigation.hooks';
import { Button } from '../../ui-component/button/button.component';
import { AppSafeAreaView } from '../../ui-component/app-safe-area-view/app-safe-area-view.component';
import LinearGradient from 'react-native-linear-gradient';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppAlert } from '../../ui-component/app-alert/app-alert.component';
import React from 'react';
export function SignIn() {
    const styles = useStyle();
    const navigation = NavigationRef;
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertType, setAlertType] = useState('error');
    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const confirmPasswordRef = useRef(null);
    const handleSignUp = () => {
        if (password !== confirmPassword) {
            setAlertType('error');
            setAlertMessage('Пароли не совпадают');
            setAlertVisible(true);
            return;
        }
        if (!fullName || !email || !password) {
            setAlertType('error');
            setAlertMessage('Пожалуйста, заполните все поля');
            setAlertVisible(true);
            return;
        }
        setAlertType('success');
        setAlertMessage('Регистрация успешно завершена!');
        setAlertVisible(true);
        setTimeout(() => {
            navigation.navigate('FirstSelect');
        }, 600);
    };
    return (React.createElement(AppSafeAreaView, null,
        React.createElement(LinearGradient, { colors: ['#0b0b16', '#102033', '#3a1c5a', '#050509'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 }, style: styles.gradient },
            React.createElement(KeyboardAwareScrollView, { contentContainerStyle: { flexGrow: 1 }, enableOnAndroid: true, extraScrollHeight: 10, keyboardOpeningTime: 0, showsVerticalScrollIndicator: false },
                React.createElement(View, { style: styles.container },
                    React.createElement(View, { style: styles.formContainer },
                        React.createElement(View, { style: styles.header },
                            React.createElement(Text, { style: styles.title }, "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F")),
                        React.createElement(View, { style: styles.inputWrapper },
                            React.createElement(Input, { label: "\u041F\u043E\u043B\u043D\u043E\u0435 \u0438\u043C\u044F", value: fullName, onChangeText: setFullName, placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0432\u0430\u0448\u0435 \u0438\u043C\u044F", returnKeyType: "next", onSubmitEditing: () => emailRef.current?.focus() })),
                        React.createElement(View, { style: styles.inputWrapper },
                            React.createElement(Input, { ref: emailRef, label: "Email", value: email, onChangeText: setEmail, placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 email", type: "email", returnKeyType: "next", onSubmitEditing: () => passwordRef.current?.focus() })),
                        React.createElement(View, { style: styles.inputWrapper },
                            React.createElement(Input, { ref: passwordRef, label: "\u041F\u0430\u0440\u043E\u043B\u044C", value: password, onChangeText: setPassword, placeholder: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C", type: "password", returnKeyType: "next", onSubmitEditing: () => confirmPasswordRef.current?.focus() })),
                        React.createElement(View, { style: styles.inputWrapper },
                            React.createElement(Input, { ref: confirmPasswordRef, label: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C", value: confirmPassword, onChangeText: setConfirmPassword, placeholder: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C", type: "password", returnKeyType: "done", onSubmitEditing: handleSignUp })),
                        React.createElement(Button, { title: "\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F", onPress: handleSignUp, size: "md" }),
                        React.createElement(TouchableOpacity, { style: styles.linkContainer, onPress: () => navigation.navigate('SignUp') },
                            React.createElement(Text, { style: styles.signInLink }, "\u0423\u0436\u0435 \u0435\u0441\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442? \u0412\u043E\u0439\u0442\u0438"))))),
            React.createElement(AppAlert, { visible: alertVisible, message: alertMessage, onClose: () => setAlertVisible(false), type: alertType === 'error' ? 'error' : 'success', autoHide: true, duration: 2000 }))));
}
