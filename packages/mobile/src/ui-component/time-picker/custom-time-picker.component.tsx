import React from 'react';
import {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Modal,
  ScrollView,
  Pressable,
  Easing,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

type Props = {
  visible: boolean;
  value?: Date;
  onClose: () => void;
  onConfirm: (date: Date) => void;
};

const SHEET_HEIGHT = 360;

export function CustomTimePicker({visible, value, onClose, onConfirm}: Props) {
  const translateY = useRef(new Animated.Value(SHEET_HEIGHT)).current;

  const [hours, setHours] = useState(9);
  const [minutes, setMinutes] = useState(0);

  const initialHours = useRef(value?.getHours() ?? 9);
  const initialMinutes = useRef(value?.getMinutes() ?? 0);

  useEffect(() => {
    if (visible) {
      setTimeout(() => {
        setHours(initialHours.current);
        setMinutes(initialMinutes.current);

        Animated.timing(translateY, {
          toValue: 0,
          duration: 800,
          easing: Easing.out(Easing.exp),
          useNativeDriver: true,
        }).start();
      }, 0);
    }
  }, [visible]);

  const close = () => {
    Animated.timing(translateY, {
      toValue: SHEET_HEIGHT,
      duration: 300,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(onClose);
  };

  const confirm = () => {
    const date = new Date();
    date.setHours(hours);
    date.setMinutes(minutes);
    date.setSeconds(0);
    close();
    onConfirm(date);
  };

  const renderColumn = (
    count: number,
    selected: number,
    onSelect: (v: number) => void,
  ) => (
    <ScrollView showsVerticalScrollIndicator={false}>
      {Array.from({length: count}).map((_, i) => {
        const active = i === selected;
        return (
          <TouchableOpacity
            key={i}
            onPress={() => onSelect(i)}
            style={{
              height: 44,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 14,
              marginVertical: 2,
              backgroundColor: active
                ? 'rgba(167,139,250,0.25)'
                : 'transparent',
            }}>
            <Text
              style={{
                color: active ? '#fff' : '#9CA3AF',
                fontSize: active ? 20 : 16,
                fontWeight: active ? '600' : '400',
              }}>
              {String(i).padStart(2, '0')}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={close}>
      <Pressable style={{flex: 1}} onPress={close}>
        <View style={{flex: 1}} />
      </Pressable>

      <Animated.View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          transform: [{translateY}],
        }}>
        <LinearGradient
          colors={['#0f172a', '#1e293b']}
          style={{
            height: SHEET_HEIGHT,
            padding: 20,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
          }}>
          <Text
            style={{
              color: '#fff',
              fontSize: 18,
              fontWeight: '600',
              textAlign: 'center',
              marginBottom: 12,
            }}>
            Выберите время
          </Text>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              height: 220,
            }}>
            <View style={{width: '48%'}}>
              {renderColumn(24, hours, setHours)}
            </View>
            <View style={{width: '48%'}}>
              {renderColumn(60, minutes, setMinutes)}
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 16,
            }}>
            <TouchableOpacity onPress={close}>
              <Text style={{color: '#9CA3AF', fontSize: 16}}>Отмена</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={confirm}>
              <Text style={{color: '#a78bfa', fontSize: 16, fontWeight: '600'}}>
                Готово
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Animated.View>
    </Modal>
  );
}
