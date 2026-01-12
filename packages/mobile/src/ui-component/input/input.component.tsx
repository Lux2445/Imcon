import React, {useState, forwardRef} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import {useInputStyles} from './input.styles.module';
import Icon from 'react-native-vector-icons/Ionicons';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  type?: 'text' | 'email' | 'password';
}

export const Input = forwardRef<TextInput, InputProps>(
  ({label, error, type = 'text', style, ...props}, ref) => {
    const [secure, setSecure] = useState(type === 'password');
    const styles = useInputStyles(!!error);

    return (
      <View style={styles.wrapper}>
        {label && <Text style={styles.label}>{label}</Text>}

        <View style={styles.inputContainer}>
          <TextInput
            {...props}
            ref={ref} // 🔑 Прокидываем ref сюда
            style={[styles.input, style]}
            placeholderTextColor="#8B8BA7"
            secureTextEntry={secure}
            keyboardType={type === 'email' ? 'email-address' : 'default'}
            autoCapitalize={type === 'email' ? 'none' : 'sentences'}
          />

          {type === 'password' && (
            <TouchableOpacity
              onPress={() => setSecure(!secure)}
              style={styles.eyeButton}
              activeOpacity={0.7}>
              <Icon
                name={secure ? 'eye-outline' : 'eye-off-outline'}
                size={18}
                color="#C084FC"
              />
            </TouchableOpacity>
          )}
        </View>

        {error && <Text style={styles.error}>{error}</Text>}
      </View>
    );
  },
);

Input.displayName = 'Input'; // обязательно для forwardRef
