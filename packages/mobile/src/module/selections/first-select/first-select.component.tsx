import {useState, useRef, useEffect} from 'react';
import {View, Text, TouchableOpacity, Animated, Easing} from 'react-native';
import {useStyle} from './first-select.styles.module';
import LinearGradient from 'react-native-linear-gradient';
import {Input} from '../../../ui-component/input/input.component';
import {NavigationRef} from '../../../navigation/navigation.hooks';
import {Button} from '../../../ui-component/button/button.component';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppSafeAreaView} from '../../../ui-component/app-safe-area-view/app-safe-area-view.component';
import {AppAlert} from '../../../ui-component/app-alert/app-alert.component';
import React from 'react';

const EDUCATION_OPTIONS = [
  'Школа',
  'Колледж',
  'Университет',
  'Другое(Укажите)',
];

function isValidDate(date: string) {
  const regex = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/;
  if (!regex.test(date)) return false;

  const [day, month, year] = date.split('.').map(Number);
  const parsedDate = new Date(year, month - 1, day);

  return (
    parsedDate.getFullYear() === year &&
    parsedDate.getMonth() === month - 1 &&
    parsedDate.getDate() === day
  );
}

function calculateAge(birthDateStr: string): number {
  const [day, month, year] = birthDateStr.split('.').map(Number);
  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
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

    const finalEducation =
      education === 'Другое(Укажите)' ? customEducation : education;

    console.log({
      birthDate,
      education: finalEducation,
      age: age,
    });

    navigation.navigate('SkillsSelect');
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
                <Text style={styles.title}>О себе</Text>
                <Text style={styles.description}>
                  Укажите дату рождения и место учёбы
                </Text>
                <Text style={styles.ageNote}>
                  * Для регистрации необходимо быть старше 16 лет
                </Text>
              </View>

              {/* Дата рождения */}
              <View style={styles.inputWrapper}>
                <Input
                  label="Дата рождения"
                  value={birthDate}
                  onChangeText={setBirthDate}
                  placeholder="ДД.ММ.ГГГГ"
                  keyboardType="number-pad"
                  returnKeyType="done"
                  maxLength={10} // Ограничиваем длину для формата ДД.ММ.ГГГГ
                />
              </View>

              {/* Select */}
              <View style={styles.inputWrapper}>
                <Text style={styles.selectLabel}>Место учёбы</Text>

                <TouchableOpacity
                  style={styles.selectBox}
                  activeOpacity={0.8}
                  onPress={() => setDropdownOpen(prev => !prev)}>
                  <Text
                    style={[
                      styles.selectText,
                      !education && {color: '#9CA3AF'},
                    ]}>
                    {education || 'Выберите вариант'}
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
                    {EDUCATION_OPTIONS.map(item => (
                      <TouchableOpacity
                        key={item}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setEducation(item);
                          setDropdownOpen(false);

                          if (item !== 'Другое(Укажите)') {
                            setCustomEducation('');
                          }
                        }}>
                        <Text style={styles.dropdownText}>{item}</Text>
                      </TouchableOpacity>
                    ))}
                  </Animated.View>
                )}
              </View>

              {/* Custom education */}
              {education === 'Другое(Укажите)' && (
                <Animated.View
                  style={{
                    opacity: customInputAnim,
                    transform: [
                      {
                        translateY: customInputAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [-8, 0],
                        }),
                      },
                    ],
                  }}>
                  <View style={styles.inputWrapper}>
                    <Input
                      label="Укажите место учёбы"
                      value={customEducation}
                      onChangeText={setCustomEducation}
                      placeholder=""
                      returnKeyType="done"
                    />
                  </View>
                </Animated.View>
              )}

              <Button title="Продолжить" onPress={handleContinue} size="md" />
            </View>
          </View>
        </KeyboardAwareScrollView>
        <AppAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => setAlertVisible(false)}
          type="error"
          autoHide={true}
          duration={2000}
        />
      </LinearGradient>
    </AppSafeAreaView>
  );
}
