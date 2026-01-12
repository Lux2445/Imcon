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

const GENDER_OPTIONS = [
  {value: 'male', label: 'Мужской'},
  {value: 'female', label: 'Женский'},
  {value: 'other', label: 'Другое'},
];

export function GenderSelect() {
  const styles = useStyle();
  const navigation = NavigationRef;

  const [selectedGender, setSelectedGender] = useState<string | null>(null);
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
