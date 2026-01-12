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

export function SignIn() {
  const styles = useStyle();
  const navigation = NavigationRef;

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

  const handleSignUp = () => {
    if (password !== confirmPassword) {
      setAlertType('error');
      setAlertMessage('Пароли не совпадают');
      setAlertVisible(true);
      return;
    }

    if (!fullName || !email || !password) {
      setAlertType('error');
      setAlertMessage('Пожалуйста, заполните все поля');
      setAlertVisible(true);
      return;
    }

    setAlertType('success');
    setAlertMessage('Регистрация успешно завершена!');
    setAlertVisible(true);

    setTimeout(() => {
      navigation.navigate('FirstSelect');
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
                  placeholder="Введите пароль"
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

        {/* Кастомный alert */}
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
