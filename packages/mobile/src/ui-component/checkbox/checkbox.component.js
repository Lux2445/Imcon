import React from 'react';
import { useStyle } from './checkbox.styles.module';
import { TouchableOpacity, View, Text } from 'react-native';
export function CheckBox({ children, style, checked, label, onChange, }) {
    const styles = useStyle();
    return (React.createElement(View, { style: styles.checkboxContainer },
        React.createElement(TouchableOpacity, { style: styles.checkbox, accessibilityLabel: label, accessibilityRole: "checkbox", accessibilityState: { checked }, onPress: () => onChange(!checked) },
            checked && React.createElement(View, { style: styles.innerCheckbox }),
            children),
        React.createElement(Text, { style: styles.label }, label)));
}
