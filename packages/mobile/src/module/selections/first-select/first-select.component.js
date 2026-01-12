import { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated, Easing } from 'react-native';
import { useStyle } from './first-select.styles.module';
import LinearGradient from 'react-native-linear-gradient';
import { Input } from '../../../ui-component/input/input.component';
import { NavigationRef } from '../../../navigation/navigation.hooks';
import { Button } from '../../../ui-component/button/button.component';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppSafeAreaView } from '../../../ui-component/app-safe-area-view/app-safe-area-view.component';
import { AppAlert } from '../../../ui-component/app-alert/app-alert.component';
import React from 'react';
const EDUCATION_OPTIONS = [
    'Школа',
    'Колледж',
    'Университет',
    'Другое(Укажите)',
];
function isValidDate(date) {
    const regex = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/;
    if (!regex.test(date))
        return false;
    const [day, month, year] = date.split('.').map(Number);
    const parsedDate = new Date(year, month - 1, day);
    return (parsedDate.getFullYear() === year &&
        parsedDate.getMonth() === month - 1 &&
        parsedDate.getDate() === day);
}
function calculateAge(birthDateStr) {
    const [day, month, year] = birthDateStr.split('.').map(Number);
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}
export function FirstSelect() {
    const styles = useStyle();
    const navigation = NavigationRef;
    const [birthDate, setBirthDate] = useState('');
    const [education, setEducation] = useState('');
    const [customEducation, setCustomEducation] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const dropdownAnim = useRef(new Animated.Value(0)).current;
    const customInputAnim = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.timing(dropdownAnim, {
            toValue: dropdownOpen ? 1 : 0,
            duration: 220,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        }).start();
    }, [dropdownOpen]);
    useEffect(() => {
        Animated.timing(customInputAnim, {
            toValue: education === 'Другое(Укажите)' ? 1 : 0,
            duration: 220,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        }).start();
    }, [education]);
    const handleContinue = () => {
        if (!birthDate || !education) {
            setAlertMessage('Пожалуйста, заполните все поля');
            setAlertVisible(true);
            return;
        }
        if (!isValidDate(birthDate)) {
            setAlertMessage('Введите корректную дату в формате ДД.ММ.ГГГГ');
            setAlertVisible(true);
            return;
        }
        const age = calculateAge(birthDate);
        if (age < 16) {
            setAlertMessage('Вам должно быть не менее 16 лет для регистрации');
            setAlertVisible(true);
            return;
        }
        if (age > 90) {
            setAlertMessage('Пожалуйста, проверьте введенную дату рождения');
            setAlertVisible(true);
            return;
        }
        if (education === 'Другое(Укажите)' && !customEducation.trim()) {
            setAlertMessage('Пожалуйста, укажите место учёбы');
            setAlertVisible(true);
            return;
        }
        const finalEducation = education === 'Другое(Укажите)' ? customEducation : education;
        console.log({
            birthDate,
            education: finalEducation,
            age: age,
        });
        navigation.navigate('SkillsSelect');
    };
    return (React.createElement(AppSafeAreaView, null,
        React.createElement(LinearGradient, { colors: ['#0b0b16', '#102033', '#3a1c5a', '#050509'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 }, style: styles.gradient },
            React.createElement(KeyboardAwareScrollView, { contentContainerStyle: { flexGrow: 1 }, enableOnAndroid: true, showsVerticalScrollIndicator: false },
                React.createElement(View, { style: styles.container },
                    React.createElement(View, { style: styles.formContainer },
                        React.createElement(View, { style: styles.header },
                            React.createElement(Text, { style: styles.title }, "\u041E \u0441\u0435\u0431\u0435"),
                            React.createElement(Text, { style: styles.description }, "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0434\u0430\u0442\u0443 \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u0438 \u043C\u0435\u0441\u0442\u043E \u0443\u0447\u0451\u0431\u044B"),
                            React.createElement(Text, { style: styles.ageNote }, "* \u0414\u043B\u044F \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u0431\u044B\u0442\u044C \u0441\u0442\u0430\u0440\u0448\u0435 16 \u043B\u0435\u0442")),
                        React.createElement(View, { style: styles.inputWrapper },
                            React.createElement(Input, { label: "\u0414\u0430\u0442\u0430 \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F", value: birthDate, onChangeText: setBirthDate, placeholder: "\u0414\u0414.\u041C\u041C.\u0413\u0413\u0413\u0413", keyboardType: "number-pad", returnKeyType: "done", maxLength: 10 })),
                        React.createElement(View, { style: styles.inputWrapper },
                            React.createElement(Text, { style: styles.selectLabel }, "\u041C\u0435\u0441\u0442\u043E \u0443\u0447\u0451\u0431\u044B"),
                            React.createElement(TouchableOpacity, { style: styles.selectBox, activeOpacity: 0.8, onPress: () => setDropdownOpen(prev => !prev) },
                                React.createElement(Text, { style: [
                                        styles.selectText,
                                        !education && { color: '#9CA3AF' },
                                    ] }, education || 'Выберите вариант')),
                            dropdownOpen && (React.createElement(Animated.View, { style: [
                                    styles.dropdown,
                                    {
                                        opacity: dropdownAnim,
                                        transform: [
                                            {
                                                translateY: dropdownAnim.interpolate({
                                                    inputRange: [0, 1],
                                                    outputRange: [-10, 0],
                                                }),
                                            },
                                        ],
                                    },
                                ] }, EDUCATION_OPTIONS.map(item => (React.createElement(TouchableOpacity, { key: item, style: styles.dropdownItem, onPress: () => {
                                    setEducation(item);
                                    setDropdownOpen(false);
                                    if (item !== 'Другое(Укажите)') {
                                        setCustomEducation('');
                                    }
                                } },
                                React.createElement(Text, { style: styles.dropdownText }, item))))))),
                        education === 'Другое(Укажите)' && (React.createElement(Animated.View, { style: {
                                opacity: customInputAnim,
                                transform: [
                                    {
                                        translateY: customInputAnim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [-8, 0],
                                        }),
                                    },
                                ],
                            } },
                            React.createElement(View, { style: styles.inputWrapper },
                                React.createElement(Input, { label: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043C\u0435\u0441\u0442\u043E \u0443\u0447\u0451\u0431\u044B", value: customEducation, onChangeText: setCustomEducation, placeholder: "", returnKeyType: "done" })))),
                        React.createElement(Button, { title: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C", onPress: handleContinue, size: "md" })))),
            React.createElement(AppAlert, { visible: alertVisible, message: alertMessage, onClose: () => setAlertVisible(false), type: "error", autoHide: true, duration: 2000 }))));
}
