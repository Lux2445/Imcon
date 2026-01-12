import { Text, StyleSheet } from 'react-native';
import { FontFamilyUtils } from '../font-family/font-family.utils';
import React from 'react';
export function StyledText(props) {
    const { style, ...others } = props;
    if (!style)
        return React.createElement(Text, { ...props });
    const { fontWeight, fontStyle, fontFamily: customFontFamily, } = StyleSheet.flatten(style);
    const fontFamily = FontFamilyUtils.toFontFamily(customFontFamily, fontWeight, fontStyle);
    return React.createElement(Text, { style: [style, { fontFamily }], ...others });
}
