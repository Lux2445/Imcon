import {useState, useRef, useEffect} from 'react';
import {View, Text, TouchableOpacity, Animated, Easing} from 'react-native';
import {useStyle} from './gender-select.styles.module';
import LinearGradient from 'react-native-linear-gradient';
import {NavigationRef} from '../../../navigation/navigation.hooks';
import {Button} from '../../../ui-component/button/button.component';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppSafeAreaView} from '../../../ui-component/app-safe-area-view/app-safe-area-view.component';
import {AppAlert} from '../../../ui-component/app-alert/app-alert.component';
import React from 'react';
import {useAuth} from '../../../contexts/auth-context'; // Хук для user
import authService from '../../../services/auth-service'; // Импорт сервиса с updateProfile

const GENDER_OPTIONS = [
  {value: 'male', label: 'Мужской'},
  {value: 'female', label: 'Женский'},
];

export function GenderSelect() {
  const styles = useStyle();
  const navigation = NavigationRef;
  const {user} = useAuth(); // Получаем текущего пользователя (id из токена)

  const [selectedGender, setSelectedGender] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'error' | 'success'>('error'); // Добавили type для success/error
  const [isUpdating, setIsUpdating] = useState(false); // Лоадер для API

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

  const handleContinue = async () => {
    if (!selectedGender) {
      console.log('❌ GenderSelect: Пол не выбран');
      setAlertType('error');
      setAlertMessage('Пожалуйста, выберите пол');
      setAlertVisible(true);
      return;
    }

    if (!user) {
      console.log('❌ GenderSelect: Пользователь не авторизован');
      setAlertType('error');
      setAlertMessage('Ошибка авторизации. Войдите заново.');
      setAlertVisible(true);
      return;
    }

    console.log('🚀 GenderSelect: Сохранение пола', {
      userId: user.id,
      selectedGender,
    });

    setIsUpdating(true); // Лоадер

    try {
      // Вызов updateProfile из сервиса (PUT /profile)
      const result = await authService.updateProfile({gender: selectedGender});
      console.log('📥 GenderSelect: Результат обновления:', result);

      if (result.success) {
        console.log('✅ Пол сохранён! Обновлённый user:', result.user);
        setAlertType('success');
        setAlertMessage('Пол сохранён успешно!');
        setAlertVisible(true);

        // Таймаут для алерта, затем переход
        setTimeout(() => {
          console.log('➡️ GenderSelect: Переход на WorkHoursSelect');
          navigation.navigate('WorkHoursSelect');
        }, 1500);
      } else {
        console.log('❌ Ошибка от API:', result.error);
        setAlertType('error');
        setAlertMessage(result.error || 'Неизвестная ошибка');
        setAlertVisible(true);
      }
    } catch (error: any) {
      console.log('💥 GenderSelect: Неожиданная ошибка:', error);
      setAlertType('error');
      setAlertMessage('Ошибка сохранения. Попробуйте снова.');
      setAlertVisible(true);
    } finally {
      setIsUpdating(false);
    }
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
          showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <View style={styles.formContainer}>
              <View style={styles.header}>
                <Text style={styles.title}>Укажите пол</Text>
                <Text style={styles.description}>Выберите ваш пол</Text>
              </View>

              {/* Выбор пола */}
              <View style={styles.inputWrapper}>
                <Text style={styles.selectLabel}>Пол</Text>
                <TouchableOpacity
                  style={styles.selectBox}
                  activeOpacity={0.8}
                  onPress={() => setDropdownOpen(prev => !prev)}>
                  <Text
                    style={[
                      styles.selectText,
                      !selectedGender && {color: '#9CA3AF'},
                    ]}>
                    {selectedGender
                      ? GENDER_OPTIONS.find(g => g.value === selectedGender)
                          ?.label || 'Выберите вариант'
                      : 'Выберите вариант'}
                  </Text>
                </TouchableOpacity>

                {dropdownOpen && (
                  <Animated.View
                    style={[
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
                    ]}>
                    {GENDER_OPTIONS.map(item => (
                      <TouchableOpacity
                        key={item.value}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setSelectedGender(item.value);
                          setDropdownOpen(false);
                        }}>
                        <Text style={styles.dropdownText}>{item.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </Animated.View>
                )}
              </View>

              <Button
                title={isUpdating ? 'Сохранение...' : 'Продолжить'}
                onPress={handleContinue}
                size="md"
                disabled={isUpdating} // Отключаем кнопку во время запроса
              />
            </View>
          </View>
        </KeyboardAwareScrollView>

        <AppAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => setAlertVisible(false)}
          type={alertType} // Теперь используем alertType (error/success)
          autoHide={true}
          duration={2000}
        />
      </LinearGradient>
    </AppSafeAreaView>
  );
}
