import { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Keyboard } from 'react-native';
import { useStyle } from './skills-select.styles.module';
import LinearGradient from 'react-native-linear-gradient';
import { Input } from '../../../ui-component/input/input.component';
import { NavigationRef } from '../../../navigation/navigation.hooks';
import { Button } from '../../../ui-component/button/button.component';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppSafeAreaView } from '../../../ui-component/app-safe-area-view/app-safe-area-view.component';
import { AppAlert } from '../../../ui-component/app-alert/app-alert.component';
import React from 'react';
export function SkillsSelect() {
    const styles = useStyle();
    const navigation = NavigationRef;
    const [skillInput, setSkillInput] = useState('');
    const [skills, setSkills] = useState([]);
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    // Используем useRef для хранения таймера автоскрытия алерта
    const alertTimeoutRef = useRef(null);
    // Используем useRef для управления фокусом инпута
    const inputRef = useRef(null);
    const addSkill = () => {
        const trimmed = skillInput.trim();
        if (!trimmed) {
            showAlert('Введите навык', false); // false - не скрывать клавиатуру
            return;
        }
        if (skills.includes(trimmed)) {
            showAlert('Навык уже добавлен', false); // false - не скрывать клавиатуру
            return;
        }
        // Проверка на максимальное количество навыков
        if (skills.length >= 7) {
            showAlert('Вы можете добавить только 7 навыков. Остальные можно будет добавить в профиле позже.', true);
            return;
        }
        setSkills([...skills, trimmed]);
        setSkillInput('');
        // Возвращаем фокус на инпут после добавления
        if (inputRef.current && inputRef.current.focus) {
            // Небольшая задержка для корректной работы фокуса
            setTimeout(() => {
                inputRef.current?.focus();
            }, 50);
        }
    };
    const removeSkill = (skill) => {
        setSkills(skills.filter(s => s !== skill));
    };
    const handleContinue = () => {
        // Скрываем клавиатуру при продолжении
        Keyboard.dismiss();
        if (skills.length === 0) {
            showAlert('Пожалуйста, добавьте хотя бы один навык', true); // true - скрыть клавиатуру
            return;
        }
        console.log('Выбранные навыки:', skills);
        navigation.navigate('GenderSelect');
    };
    // Обработчик закрытия алерта
    const handleAlertClose = () => {
        if (alertTimeoutRef.current) {
            clearTimeout(alertTimeoutRef.current);
            alertTimeoutRef.current = null;
        }
        setAlertVisible(false);
    };
    // Обновленная функция showAlert с параметром hideKeyboard
    const showAlert = (message, hideKeyboard = false) => {
        // Скрываем клавиатуру только если hideKeyboard = true
        if (hideKeyboard) {
            Keyboard.dismiss();
        }
        setAlertMessage(message);
        setAlertVisible(true);
        // Автоматическое скрытие алерта через 3 секунды
        if (alertTimeoutRef.current) {
            clearTimeout(alertTimeoutRef.current);
        }
        alertTimeoutRef.current = setTimeout(() => {
            setAlertVisible(false);
            alertTimeoutRef.current = null;
        }, 3000);
    };
    // Очищаем таймер при размонтировании компонента
    React.useEffect(() => {
        return () => {
            if (alertTimeoutRef.current) {
                clearTimeout(alertTimeoutRef.current);
            }
        };
    }, []);
    const handleAddPress = () => {
        addSkill();
    };
    // Обработчик отправки с клавиатуры
    const handleSubmitEditing = () => {
        addSkill();
    };
    return (React.createElement(AppSafeAreaView, null,
        React.createElement(LinearGradient, { colors: ['#0b0b16', '#102033', '#3a1c5a', '#050509'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 }, style: styles.gradient },
            React.createElement(KeyboardAwareScrollView, { contentContainerStyle: { flexGrow: 1 }, enableOnAndroid: true, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled" },
                React.createElement(View, { style: styles.container },
                    React.createElement(View, { style: styles.formContainer },
                        React.createElement(View, { style: styles.header },
                            React.createElement(Text, { style: styles.title }, "\u0412\u0430\u0448\u0438 \u043D\u0430\u0432\u044B\u043A\u0438"),
                            React.createElement(Text, { style: styles.description }, "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0432\u044B\u043A\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u043C\u0438 \u0432\u044B \u0432\u043B\u0430\u0434\u0435\u0435\u0442\u0435"),
                            React.createElement(Text, { style: styles.skillsCounter },
                                skills.length,
                                "/7 \u043D\u0430\u0432\u044B\u043A\u043E\u0432 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E")),
                        React.createElement(View, { style: styles.inputWrapper },
                            React.createElement(Input, { ref: inputRef, label: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043D\u0430\u0432\u044B\u043A", value: skillInput, onChangeText: setSkillInput, placeholder: "", returnKeyType: "done", onSubmitEditing: handleSubmitEditing, blurOnSubmit: false }),
                            React.createElement(Button, { title: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C", onPress: handleAddPress, size: "sm", disabled: skillInput.trim().length === 0 })),
                        React.createElement(View, { style: styles.chipsContainer }, skills.map(skill => (React.createElement(View, { key: skill, style: styles.chip },
                            React.createElement(Text, { style: styles.chipText }, skill.length > 10 ? skill.slice(0, 8) + '...' : skill),
                            React.createElement(TouchableOpacity, { onPress: () => removeSkill(skill), style: styles.chipRemove },
                                React.createElement(Text, { style: styles.chipRemoveText }, "\u2715")))))),
                        React.createElement(Button, { title: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C", onPress: handleContinue, size: "md", style: styles.continueButton })))),
            React.createElement(AppAlert, { visible: alertVisible, message: alertMessage, onClose: handleAlertClose, type: "error", autoHide: true, duration: 3000 }))));
}
