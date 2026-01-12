import {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useStyle} from './sign-up.styles.module';
import {Input} from '../../ui-component/input/input.component';
import {NavigationRef} from '../../navigation/navigation.hooks';
import {Button} from '../../ui-component/button/button.component';
import {AppSafeAreaView} from '../../ui-component/app-safe-area-view/app-safe-area-view.component';
import LinearGradient from 'react-native-linear-gradient';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppAlert} from '../../ui-component/app-alert/app-alert.component';
import React from 'react';

export function SignUp() {
  const styles = useStyle();
  const navigation = NavigationRef;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'error' | 'success'>('error');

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

  return (
    <AppSafeAreaView>
      <LinearGradient
        colors={['#0b0b16', '#102033', '#3a1c5a', '#050509']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.gradient}>
        <KeyboardAwareScrollView
          contentContainerStyle={{flexGrow: 1}}
          enableOnAndroid={true}
          extraScrollHeight={10}
          keyboardOpeningTime={0}
          showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <View style={styles.formContainer}>
              <View style={styles.header}>
                <Text style={styles.title}>Вход</Text>
              </View>

              <View style={styles.inputWrapper}>
                <Input
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Введите email"
                  type="email"
                  returnKeyType="next"
                  onSubmitEditing={() => {}}
                />
              </View>

              <View style={styles.inputWrapper}>
                <Input
                  label="Пароль"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Введите пароль"
                  type="password"
                  returnKeyType="next"
                  onSubmitEditing={() => {}}
                />
              </View>

              <Button
                title="Войти"
                onPress={handleSignUp}
                size="md"
                style={styles.signUpButton}
              />

              <TouchableOpacity
                style={styles.linkContainer}
                onPress={() => navigation.navigate('SignIn')}>
                <Text style={styles.signInLink}>
                  Еще нет аккаунта? Зарегистрируйтесь
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAwareScrollView>

        {/* Кастомный алерт */}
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
