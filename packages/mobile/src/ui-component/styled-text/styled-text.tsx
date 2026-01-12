import {ReactNode} from 'react';
import {Text, TextProps, StyleSheet} from 'react-native';
import {FontFamilyUtils} from '../font-family/font-family.utils';
import React from 'react';

export function StyledText(props: TextProps & {children: ReactNode}) {
  const {style, ...others} = props;
  if (!style) return <Text {...props} />;

  const {
    fontWeight,
    fontStyle,
    fontFamily: customFontFamily,
  } = StyleSheet.flatten(style);
  const fontFamily = FontFamilyUtils.toFontFamily(
    customFontFamily,
    fontWeight,
    fontStyle,
  );

  return <Text style={[style, {fontFamily}]} {...others} />;
}
