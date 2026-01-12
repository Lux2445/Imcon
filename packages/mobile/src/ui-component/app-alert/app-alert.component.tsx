import {useEffect, useRef} from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useStyle} from './app-alert.styles.module';
import React from 'react';

type AppAlertProps = {
  visible: boolean;
  title?: string;
  message: string;
  onClose: () => void;
  type?: 'error' | 'warning' | 'info' | 'success';
  autoHide?: boolean;
  duration?: number;
};

export function AppAlert({
  visible,
  title,
  message,
  onClose,
  type = 'error',
  autoHide = true,
  duration = 2000,
}: AppAlertProps) {
  const styles = useStyle();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: visible ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();

    let timer: NodeJS.Timeout;
    if (visible && autoHide) {
      timer = setTimeout(() => {
        onClose();
      }, duration);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [visible, autoHide, duration]);

  // Цвет и иконка в зависимости от типа
  const {iconColor, icon, defaultTitle} = (() => {
    switch (type) {
      case 'error':
        return {iconColor: '#F87171', icon: '❌', defaultTitle: 'Ошибка'};
      case 'warning':
        return {iconColor: '#FBBF24', icon: '⚠️', defaultTitle: 'Внимание'};
      case 'info':
        return {iconColor: '#60A5FA', icon: 'ℹ️', defaultTitle: 'Информация'};
      case 'success':
        return {iconColor: '#34D399', icon: '✅', defaultTitle: 'Успешно'};
      default:
        return {iconColor: '#60A5FA', icon: 'ℹ️', defaultTitle: 'Информация'};
    }
  })();

  return (
    <View pointerEvents="box-none" style={StyleSheet.absoluteFillObject}>
      {/* Затемнённый фон */}
      <Animated.View
        pointerEvents="none"
        style={{
          ...StyleSheet.absoluteFillObject,
          backgroundColor: 'rgba(0,0,0,0.4)',
          opacity: anim,
        }}
      />

      {/* Сам alert */}
      <Animated.View
        pointerEvents={visible ? 'auto' : 'none'}
        style={[
          styles.container,
          {
            opacity: anim,
            transform: [
              {
                scale: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.85, 1],
                }),
              },
              {
                translateY: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-40, 0],
                }),
              },
            ],
          },
        ]}>
        <LinearGradient
          colors={['#141428', '#1e1b3a']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          style={styles.card}>
          <Text style={[styles.icon, {color: iconColor}]}>{icon}</Text>
          <Text style={styles.title}>{title || defaultTitle}</Text>
          <Text style={styles.message}>{message}</Text>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onClose}
            style={styles.button}>
            <LinearGradient
              colors={['#7c3aed', '#a855f7']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              style={styles.buttonGradient}>
              <Text style={styles.buttonText}>OK</Text>
            </LinearGradient>
          </TouchableOpacity>
        </LinearGradient>
      </Animated.View>
    </View>
  );
}
