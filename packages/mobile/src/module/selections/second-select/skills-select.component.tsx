import {useState, useRef} from 'react';
import {View, Text, TouchableOpacity, Keyboard} from 'react-native';
import {useStyle} from './skills-select.styles.module';
import LinearGradient from 'react-native-linear-gradient';
import {Input} from '../../../ui-component/input/input.component';
import {NavigationRef} from '../../../navigation/navigation.hooks';
import {Button} from '../../../ui-component/button/button.component';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppSafeAreaView} from '../../../ui-component/app-safe-area-view/app-safe-area-view.component';
import {AppAlert} from '../../../ui-component/app-alert/app-alert.component';
import React from 'react';

export function SkillsSelect() {
  const styles = useStyle();
  const navigation = NavigationRef;

  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState<string[]>([]);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  // Используем useRef для хранения таймера автоскрытия алерта
  const alertTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Используем useRef для управления фокусом инпута
  const inputRef = useRef<any>(null);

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
      showAlert(
        'Вы можете добавить только 7 навыков. Остальные можно будет добавить в профиле позже.',
        true, // true - скрыть клавиатуру
      );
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

  const removeSkill = (skill: string) => {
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
  const showAlert = (message: string, hideKeyboard = false) => {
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

  return (
    <AppSafeAreaView>
      <LinearGradient
        colors={['#0b0b16', '#102033', '#3a1c5a', '#050509']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.gradient}>
        <KeyboardAwareScrollView
          contentContainerStyle={{flexGrow: 1}}
          enableOnAndroid
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View style={styles.container}>
            <View style={styles.formContainer}>
              <View style={styles.header}>
                <Text style={styles.title}>Ваши навыки</Text>
                <Text style={styles.description}>
                  Введите навыки, которыми вы владеете
                </Text>
                <Text style={styles.skillsCounter}>
                  {skills.length}/7 навыков добавлено
                </Text>
              </View>

              {/* Input для навыка */}
              <View style={styles.inputWrapper}>
                <Input
                  ref={inputRef}
                  label="Добавить навык"
                  value={skillInput}
                  onChangeText={setSkillInput}
                  placeholder=""
                  returnKeyType="done"
                  onSubmitEditing={handleSubmitEditing}
                  blurOnSubmit={false}
                />
                <Button
                  title="Добавить"
                  onPress={handleAddPress}
                  size="sm"
                  disabled={skillInput.trim().length === 0}
                />
              </View>

              {/* Список чипов */}
              <View style={styles.chipsContainer}>
                {skills.map(skill => (
                  <View key={skill} style={styles.chip}>
                    <Text style={styles.chipText}>
                      {skill.length > 10 ? skill.slice(0, 8) + '...' : skill}
                    </Text>
                    <TouchableOpacity
                      onPress={() => removeSkill(skill)}
                      style={styles.chipRemove}>
                      <Text style={styles.chipRemoveText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>

              <Button
                title="Продолжить"
                onPress={handleContinue}
                size="md"
                style={styles.continueButton}
              />
            </View>
          </View>
        </KeyboardAwareScrollView>

        <AppAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={handleAlertClose}
          type="error"
          autoHide={true}
          duration={3000}
        />
      </LinearGradient>
    </AppSafeAreaView>
  );
}
