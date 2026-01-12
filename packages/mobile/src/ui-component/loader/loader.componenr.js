import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');
const squareCount = 4;
export function Loader() {
    const animatedValues = useRef([...Array(squareCount)].map(() => ({
        x: new Animated.Value(0),
        y: new Animated.Value(0),
        rotate: new Animated.Value(0),
        scale: new Animated.Value(1),
    }))).current;
    useEffect(() => {
        animatedValues.forEach((anim, i) => {
            const loopAnimation = () => {
                const sequence = Animated.sequence([
                    Animated.parallel([
                        Animated.timing(anim.x, {
                            toValue: 30,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                        Animated.timing(anim.rotate, {
                            toValue: 90,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                        Animated.timing(anim.scale, {
                            toValue: 1.2,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                    ]),
                    Animated.parallel([
                        Animated.timing(anim.y, {
                            toValue: 30,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                        Animated.timing(anim.rotate, {
                            toValue: 180,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                        Animated.timing(anim.scale, {
                            toValue: 1.4,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                    ]),
                    Animated.parallel([
                        Animated.timing(anim.x, {
                            toValue: 0,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                        Animated.timing(anim.rotate, {
                            toValue: 270,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                        Animated.timing(anim.scale, {
                            toValue: 1.2,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                    ]),
                    Animated.parallel([
                        Animated.timing(anim.y, {
                            toValue: 0,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                        Animated.timing(anim.rotate, {
                            toValue: 360,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                        Animated.timing(anim.scale, {
                            toValue: 1,
                            duration: 400,
                            useNativeDriver: true,
                        }),
                    ]),
                ]);
                sequence.start(() => {
                    anim.rotate.setValue(0);
                    loopAnimation();
                });
            };
            // Старт с задержкой
            setTimeout(loopAnimation, i * 400);
        });
    }, []);
    return (React.createElement(View, { style: styles.container }, animatedValues.map((anim, i) => {
        const rotate = anim.rotate.interpolate({
            inputRange: [0, 360],
            outputRange: ['0deg', '360deg'],
        });
        return (React.createElement(Animated.View, { key: i, style: [
                styles.square,
                {
                    transform: [
                        { translateX: anim.x },
                        { translateY: anim.y },
                        { rotate },
                        { scale: anim.scale },
                    ],
                },
            ] }));
    })));
}
const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        left: 0,
        width,
        height,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    square: {
        position: 'absolute',
        width: 20,
        height: 20,
        backgroundColor: '#4379EE',
        borderRadius: 10,
    },
});
