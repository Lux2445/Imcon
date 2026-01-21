import {useState, useRef, useEffect} from 'react';
import {View, Text, TouchableOpacity, Animated, Easing} from 'react-native';
import {useStyle} from './work-hour-select.styles.module';
import LinearGradient from 'react-native-linear-gradient';
import {NavigationRef} from '../../../navigation/navigation.hooks';
import {Button} from '../../../ui-component/button/button.component';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppSafeAreaView} from '../../../ui-component/app-safe-area-view/app-safe-area-view.component';
import {AppAlert} from '../../../ui-component/app-alert/app-alert.component';
import {CustomTimePicker} from '../../../ui-component/time-picker/custom-time-picker.component';
import React from 'react';
import {useAuth} from '../../../contexts/auth-context'; // Хук для user
import authService from '../../../services/auth-service'; // Сервис для updateProfile

const WORK_HOURS_OPTIONS = [
  {value: '08-17', label: '08:00 – 17:00'},
  {value: '09-18', label: '09:00 – 18:00'},
  {value: '10-19', label: '10:00 – 19:00'},
  {value: 'flexible', label: 'Свободный график'},
  {value: 'shift', label: 'Сменный график'},
  {value: 'custom', label: 'Другое'},
];

export function WorkHoursSelect() {
  const styles = useStyle();
  const navigation = NavigationRef;
  const {user} = useAuth(); // Получаем текущего пользователя (id из токена)

  const [selectedHours, setSelectedHours] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [fromTime, setFromTime] = useState<Date | null>(null);
  const [toTime, setToTime] = useState<Date | null>(null);

  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'error' | 'success'>('error'); // Добавили type для success/error
  const [isUpdating, setIsUpdating] = useState(false); // Лоадер для API

  const dropdownAnim = useRef(new Animated.Value(0)).current;
  const timeSectionAnim = useRef(new Animated.Value(0)).current;
  const [showTimeSection, setShowTimeSection] = useState(false);

  useEffect(() => {
    Animated.timing(dropdownAnim, {
      toValue: dropdownOpen ? 1 : 0,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [dropdownOpen]);

  useEffect(() => {
    if (selectedHours === 'custom') {
      setShowTimeSection(true);
      Animated.timing(timeSectionAnim, {
        toValue: 1,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    } else if (showTimeSection) {
      Animated.timing(timeSectionAnim, {
        toValue: 0,
        duration: 200,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start(() => {
        setShowTimeSection(false);
      });
    }
  }, [selectedHours]);

  const formatTime = (date: Date | null) => {
    if (!date) return '--:--';
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleSelectHours = (value: string) => {
    setSelectedHours(value);
    setDropdownOpen(false);

    if (value !== 'custom') {
      setFromTime(null);
      setToTime(null);
    }
  };

  const handleContinue = async () => {
    if (!selectedHours) {
      console.log('❌ WorkHoursSelect: График не выбран');
      setAlertType('error');
      setAlertMessage('Пожалуйста, выберите график работы');
      setAlertVisible(true);
      return;
    }

    if (!user) {
      console.log('❌ WorkHoursSelect: Пользователь не авторизован');
      setAlertType('error');
      setAlertMessage('Ошибка авторизации. Войдите заново.');
      setAlertVisible(true);
      return;
    }

    if (selectedHours === 'custom') {
      if (!fromTime || !toTime) {
        console.log('❌ WorkHoursSelect: Время не выбрано для custom');
        setAlertType('error');
        setAlertMessage('Пожалуйста, выберите время с и до');
        setAlertVisible(true);
        return;
      }
    }

    console.log('🚀 WorkHoursSelect: Сохранение часов работы', {
      userId: user.id,
      selectedHours,
      fromTime,
      toTime,
    });

    setIsUpdating(true);
    try {
      let workingHoursData: any;
      if (selectedHours === 'custom') {
        workingHoursData = {
          from: fromTime?.toISOString(),
          to: toTime?.toISOString(),
        };
      } else {
        workingHoursData = selectedHours;
      }

      const result = await authService.updateProfile({
        workingHours: workingHoursData,
      });
      console.log('📥 WorkHoursSelect: Результат обновления:', result);

      if (result.success) {
        console.log('✅ Часы работы сохранены! Обновлённый user:', result.user);
        setAlertType('success');
        setAlertMessage('График работы сохранён успешно!');
        setAlertVisible(true);

        setTimeout(() => {
          console.log('➡️ WorkHoursSelect: Переход на DrawerNavigator');
          navigation.navigate('DrawerNavigator');
        }, 1500);
      } else {
        console.log('❌ Ошибка от API:', result.error);
        setAlertType('error');
        setAlertMessage(result.error || 'Неизвестная ошибка сохранения');
        setAlertVisible(true);
      }
    } catch (error: any) {
      console.log('💥 WorkHoursSelect: Неожиданная ошибка:', error);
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
                <Text style={styles.title}>Часы работы</Text>
                <Text style={styles.description}>
                  Выберите удобный график работы
                </Text>
              </View>

              <View style={styles.inputWrapper}>
                <Text style={styles.selectLabel}>График</Text>

                <TouchableOpacity
                  style={styles.selectBox}
                  activeOpacity={0.8}
                  onPress={() => setDropdownOpen(p => !p)}>
                  <Text
                    style={[
                      styles.selectText,
                      !selectedHours && {color: '#9CA3AF'},
                    ]}>
                    {selectedHours
                      ? WORK_HOURS_OPTIONS.find(h => h.value === selectedHours)
                          ?.label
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
                    {WORK_HOURS_OPTIONS.map(item => (
                      <TouchableOpacity
                        key={item.value}
                        style={styles.dropdownItem}
                        onPress={() => handleSelectHours(item.value)}>
                        <Text style={styles.dropdownText}>{item.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </Animated.View>
                )}
              </View>

              {showTimeSection && (
                <Animated.View
                  style={[
                    styles.customTimeWrapper,
                    {
                      opacity: timeSectionAnim,
                      transform: [
                        {
                          translateY: timeSectionAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [-15, 0],
                          }),
                        },
                      ],
                    },
                  ]}>
                  <View style={styles.timeColumn}>
                    <Text style={styles.timeLabel}>С</Text>
                    <TouchableOpacity
                      style={styles.timeBox}
                      onPress={() => setShowFromPicker(true)}>
                      <Text style={styles.timeText}>
                        {formatTime(fromTime)}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.timeColumn}>
                    <Text style={styles.timeLabel}>До</Text>
                    <TouchableOpacity
                      style={styles.timeBox}
                      onPress={() => setShowToPicker(true)}>
                      <Text style={styles.timeText}>{formatTime(toTime)}</Text>
                    </TouchableOpacity>
                  </View>
                </Animated.View>
              )}

              <Button
                title={isUpdating ? 'Сохранение...' : 'Продолжить'}
                onPress={handleContinue}
                size="md"
                disabled={isUpdating}
              />
            </View>
          </View>
        </KeyboardAwareScrollView>

        <CustomTimePicker
          visible={showFromPicker}
          value={fromTime || undefined}
          onClose={() => setShowFromPicker(false)}
          onConfirm={date => setFromTime(date)}
        />

        <CustomTimePicker
          visible={showToPicker}
          value={toTime || undefined}
          onClose={() => setShowToPicker(false)}
          onConfirm={date => setToTime(date)}
        />

        <AppAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => setAlertVisible(false)}
          type={alertType}
          autoHide={true}
          duration={2000}
        />
      </LinearGradient>
    </AppSafeAreaView>
  );
}
