import { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated, Easing } from 'react-native';
import { useStyle } from './gender-select.styles.module';
import LinearGradient from 'react-native-linear-gradient';
import { NavigationRef } from '../../../navigation/navigation.hooks';
import { Button } from '../../../ui-component/button/button.component';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppSafeAreaView } from '../../../ui-component/app-safe-area-view/app-safe-area-view.component';
import { AppAlert } from '../../../ui-component/app-alert/app-alert.component';
import React from 'react';
const GENDER_OPTIONS = [
    { value: 'male', label: 'Мужской' },
    { value: 'female', label: 'Женский' },
    { value: 'other', label: 'Другое' },
];
export function GenderSelect() {
    const styles = useStyle();
    const navigation = NavigationRef;
    const [selectedGender, setSelectedGender] = useState(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    // Анимации
    const dropdownAnim = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.timing(dropdownAnim, {
            toValue: dropdownOpen ? 1 : 0,
            duration: 220,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        }).start();
    }, [dropdownOpen]);
    const handleContinue = () => {
        if (!selectedGender) {
            setAlertMessage('Пожалуйста, выберите пол');
            setAlertVisible(true);
            return;
        }
        console.log('Выбранный пол:', selectedGender);
        navigation.navigate('WorkHoursSelect');
    };
    return (React.createElement(AppSafeAreaView, null,
        React.createElement(LinearGradient, { colors: ['#0b0b16', '#102033', '#3a1c5a', '#050509'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 }, style: styles.gradient },
            React.createElement(KeyboardAwareScrollView, { contentContainerStyle: { flexGrow: 1 }, enableOnAndroid: true, showsVerticalScrollIndicator: false },
                React.createElement(View, { style: styles.container },
                    React.createElement(View, { style: styles.formContainer },
                        React.createElement(View, { style: styles.header },
                            React.createElement(Text, { style: styles.title }, "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043F\u043E\u043B"),
                            React.createElement(Text, { style: styles.description }, "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0430\u0448 \u043F\u043E\u043B")),
                        React.createElement(View, { style: styles.inputWrapper },
                            React.createElement(Text, { style: styles.selectLabel }, "\u041F\u043E\u043B"),
                            React.createElement(TouchableOpacity, { style: styles.selectBox, activeOpacity: 0.8, onPress: () => setDropdownOpen(prev => !prev) },
                                React.createElement(Text, { style: [
                                        styles.selectText,
                                        !selectedGender && { color: '#9CA3AF' },
                                    ] }, selectedGender
                                    ? GENDER_OPTIONS.find(g => g.value === selectedGender)
                                        ?.label || 'Выберите вариант'
                                    : 'Выберите вариант')),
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
                                ] }, GENDER_OPTIONS.map(item => (React.createElement(TouchableOpacity, { key: item.value, style: styles.dropdownItem, onPress: () => {
                                    setSelectedGender(item.value);
                                    setDropdownOpen(false);
                                } },
                                React.createElement(Text, { style: styles.dropdownText }, item.label))))))),
                        React.createElement(Button, { title: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C", onPress: handleContinue, size: "md" })))),
            React.createElement(AppAlert, { visible: alertVisible, message: alertMessage, onClose: () => setAlertVisible(false), type: "error", autoHide: true, duration: 2000 }))));
}
