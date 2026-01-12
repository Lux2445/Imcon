import React, { useState, forwardRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, } from 'react-native';
import { useInputStyles } from './input.styles.module';
import Icon from 'react-native-vector-icons/Ionicons';
export const Input = forwardRef(({ label, error, type = 'text', style, ...props }, ref) => {
    const [secure, setSecure] = useState(type === 'password');
    const styles = useInputStyles(!!error);
    return (React.createElement(View, { style: styles.wrapper },
        label && React.createElement(Text, { style: styles.label }, label),
        React.createElement(View, { style: styles.inputContainer },
            React.createElement(TextInput, { ...props, ref: ref, style: [styles.input, style], placeholderTextColor: "#8B8BA7", secureTextEntry: secure, keyboardType: type === 'email' ? 'email-address' : 'default', autoCapitalize: type === 'email' ? 'none' : 'sentences' }),
            type === 'password' && (React.createElement(TouchableOpacity, { onPress: () => setSecure(!secure), style: styles.eyeButton, activeOpacity: 0.7 },
                React.createElement(Icon, { name: secure ? 'eye-outline' : 'eye-off-outline', size: 18, color: "#C084FC" })))),
        error && React.createElement(Text, { style: styles.error }, error)));
});
Input.displayName = 'Input'; // обязательно для forwardRef
