import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Animated, Modal, ScrollView, Pressable, Easing, } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
const SHEET_HEIGHT = 360;
export function CustomTimePicker({ visible, value, onClose, onConfirm }) {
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
    const renderColumn = (count, selected, onSelect) => (React.createElement(ScrollView, { showsVerticalScrollIndicator: false }, Array.from({ length: count }).map((_, i) => {
        const active = i === selected;
        return (React.createElement(TouchableOpacity, { key: i, onPress: () => onSelect(i), style: {
                height: 44,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 14,
                marginVertical: 2,
                backgroundColor: active
                    ? 'rgba(167,139,250,0.25)'
                    : 'transparent',
            } },
            React.createElement(Text, { style: {
                    color: active ? '#fff' : '#9CA3AF',
                    fontSize: active ? 20 : 16,
                    fontWeight: active ? '600' : '400',
                } }, String(i).padStart(2, '0'))));
    })));
    return (React.createElement(Modal, { visible: visible, transparent: true, animationType: "none", onRequestClose: close },
        React.createElement(Pressable, { style: { flex: 1 }, onPress: close },
            React.createElement(View, { style: { flex: 1 } })),
        React.createElement(Animated.View, { style: {
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                transform: [{ translateY }],
            } },
            React.createElement(LinearGradient, { colors: ['#0f172a', '#1e293b'], style: {
                    height: SHEET_HEIGHT,
                    padding: 20,
                    borderTopLeftRadius: 28,
                    borderTopRightRadius: 28,
                } },
                React.createElement(Text, { style: {
                        color: '#fff',
                        fontSize: 18,
                        fontWeight: '600',
                        textAlign: 'center',
                        marginBottom: 12,
                    } }, "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0440\u0435\u043C\u044F"),
                React.createElement(View, { style: {
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        height: 220,
                    } },
                    React.createElement(View, { style: { width: '48%' } }, renderColumn(24, hours, setHours)),
                    React.createElement(View, { style: { width: '48%' } }, renderColumn(60, minutes, setMinutes))),
                React.createElement(View, { style: {
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: 16,
                    } },
                    React.createElement(TouchableOpacity, { onPress: close },
                        React.createElement(Text, { style: { color: '#9CA3AF', fontSize: 16 } }, "\u041E\u0442\u043C\u0435\u043D\u0430")),
                    React.createElement(TouchableOpacity, { onPress: confirm },
                        React.createElement(Text, { style: { color: '#a78bfa', fontSize: 16, fontWeight: '600' } }, "\u0413\u043E\u0442\u043E\u0432\u043E")))))));
}
