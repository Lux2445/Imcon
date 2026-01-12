import React from 'react';
import {useStyle} from './checkbox.styles.module';
import {TouchableOpacity, View, Text} from 'react-native';

export function CheckBox({
  children,
  style,
  checked,
  label,
  onChange,
}: {
  children?: React.ReactNode;
  style?: object;
  checked?: boolean;
  label?: string;
  onChange: (checked: boolean) => void;
}) {
  const styles = useStyle();

  return (
    <View style={styles.checkboxContainer}>
      <TouchableOpacity
        style={styles.checkbox}
        accessibilityLabel={label}
        accessibilityRole="checkbox"
        accessibilityState={{checked}}
        onPress={() => onChange(!checked)}>
        {checked && <View style={styles.innerCheckbox} />}
        {children}
      </TouchableOpacity>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
