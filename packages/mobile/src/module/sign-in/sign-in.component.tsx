import {useState, useRef} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useStyle} from './sign-in.styles.module';
import {Input} from '../../ui-component/input/input.component';
import {NavigationRef} from '../../navigation/navigation.hooks';
import {Button} from '../../ui-component/button/button.component';
import {AppSafeAreaView} from '../../ui-component/app-safe-area-view/app-safe-area-view.component';
import LinearGradient from 'react-native-linear-gradient';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppAlert} from '../../ui-component/app-alert/app-alert.component';
import React from 'react';
import {useAuth} from '../../contexts/auth-context';

export function SignIn() {
  const styles = useStyle();
  const navigation = NavigationRef;
  const {register, login} = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'error' | 'success'>('error');

  const emailRef = useRef<any>(null);
  const passwordRef = useRef<any>(null);
  const confirmPasswordRef = useRef<any>(null);

  const handleSignUp = async () => {
    console.log('🚀 === НАЧАЛО РЕГИСТРАЦИИ ===');
    console.log('📝 Данные формы:', {
      fullName,
      email,
      passwordLength: password.length,
      confirmPasswordLength: confirmPassword.length,
    });

    // Валидация паролей
    if (password !== confirmPassword) {
      console.log('❌ Ошибка: Пароли не совпадают');
      setAlertType('error');
      setAlertMessage('Пароли не совпадают');
      setAlertVisible(true);
      return;
    }

    // Валидация длины пароля (мин. 6, как bcrypt обычно)
    if (password.length < 6) {
      console.log('❌ Ошибка: Пароль слишком короткий');
      setAlertType('error');
      setAlertMessage('Пароль должен быть минимум 6 символов');
      setAlertVisible(true);
      return;
    }

    // Валидация полей
    if (!fullName.trim() || !email.trim() || !password) {
      console.log('❌ Ошибка: Не все поля заполнены');
      setAlertType('error');
      setAlertMessage('Пожалуйста, заполните все обязательные поля');
      setAlertVisible(true);
      return;
    }

    // Вызов API регистрации
    try {
      console.log('📤 Отправка запроса на /auth/register...');
      const registerResult = await register(email, password, fullName);
      console.log('📥 Ответ от register:', registerResult);

      if (registerResult.success) {
        console.log('✅ Регистрация успешна! userId:', registerResult.userId);
        console.log('🔄 Авто-логин под новым аккаунтом...');

        // Авто-логин
        const loginResult = await login(email, password);
        console.log('📥 Ответ от login:', loginResult);

        if (loginResult.success) {
          console.log('✅ Авто-логин успешен! User:', loginResult.user);
          setAlertType('success');
          setAlertMessage('Регистрация и вход успешны! Добро пожаловать!');
          setAlertVisible(true);

          setTimeout(() => {
            console.log('➡️ Переход на FirstSelect (авторизован)');
            navigation.navigate('FirstSelect');
            setAlertVisible(false);
          }, 2000);
        } else {
          console.log('❌ Авто-логин провалился:', loginResult.error);
          setAlertType('error');
          setAlertMessage(
            'Регистрация ок, но вход не удался. Попробуйте войти вручную.',
          );
          setAlertVisible(true);
        }
      } else {
        console.log('❌ Ошибка от register API:', registerResult.error);
        setAlertType('error');
        setAlertMessage(
          registerResult.error || 'Неизвестная ошибка регистрации',
        );
        setAlertVisible(true);
      }
    } catch (error: any) {
      console.log('💥 ПОЛНАЯ ОШИБКА РЕГИСТРАЦИИ:', error);
      console.log('💥 Детали:', {
        message: error.message,
        response: error.response
          ? {
              status: error.response.status,
              data: error.response.data,
            }
          : 'No response',
      });
      setAlertType('error');
      setAlertMessage(
        error.message || 'Ошибка регистрации. Проверьте соединение.',
      );
      setAlertVisible(true);
    }
    console.log('🏁 === КОНЕЦ РЕГИСТРАЦИИ ===');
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
                <Text style={styles.title}>Регистрация</Text>
              </View>

              <View style={styles.inputWrapper}>
                <Input
                  label="Полное имя"
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Введите ваше имя"
                  returnKeyType="next"
                  onSubmitEditing={() => emailRef.current?.focus()}
                />
              </View>

              <View style={styles.inputWrapper}>
                <Input
                  ref={emailRef}
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Введите email"
                  type="email"
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                />
              </View>

              <View style={styles.inputWrapper}>
                <Input
                  ref={passwordRef}
                  label="Пароль"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Введите пароль (мин. 6 символов)"
                  type="password"
                  returnKeyType="next"
                  onSubmitEditing={() => confirmPasswordRef.current?.focus()}
                />
              </View>

              <View style={styles.inputWrapper}>
                <Input
                  ref={confirmPasswordRef}
                  label="Подтвердите пароль"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Повторите пароль"
                  type="password"
                  returnKeyType="done"
                  onSubmitEditing={handleSignUp}
                />
              </View>

              <Button
                title="Зарегистрироваться"
                onPress={handleSignUp}
                size="md"
              />

              <TouchableOpacity
                style={styles.linkContainer}
                onPress={() => navigation.navigate('SignUp')}>
                <Text style={styles.signInLink}>Уже есть аккаунт? Войти</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAwareScrollView>

        <AppAlert
          visible={alertVisible}
          message={alertMessage}
          onClose={() => setAlertVisible(false)}
          type={alertType === 'error' ? 'error' : 'success'}
          autoHide={true}
          duration={2000}
        />
      </LinearGradient>
    </AppSafeAreaView>
  );
}
