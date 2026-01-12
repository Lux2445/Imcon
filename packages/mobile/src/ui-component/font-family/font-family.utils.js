export class FontFamilyUtils {
    /**
     * Converts given StyleSheet font weight and font style to the font family.
     */
    static toFontFamily(fontFamily, fontWeight, fontStyle) {
        if (fontFamily) {
            return fontFamily;
        }
        if (fontWeight === '100' || fontWeight === 100 || fontWeight === 'thin') {
            return fontStyle !== 'italic'
                ? this.fontFamilies.thin
                : this.fontFamilies.thinItalic;
        }
        else if (fontWeight === 200 ||
            fontWeight === '200' ||
            fontWeight === 'ultralight') {
            return fontStyle !== 'italic'
                ? this.fontFamilies.ultraLight
                : this.fontFamilies.ultraLightItalic;
        }
        else if (fontWeight === 300 ||
            fontWeight === '300' ||
            fontWeight === 'light') {
            return fontStyle !== 'italic'
                ? this.fontFamilies.light
                : this.fontFamilies.lightItalic;
        }
        else if (fontWeight === 500 ||
            fontWeight === '500' ||
            fontWeight === 'medium') {
            return fontStyle !== 'italic'
                ? this.fontFamilies.medium
                : this.fontFamilies.mediumItalic;
        }
        else if (fontWeight === 600 ||
            fontWeight === '600' ||
            fontWeight === 'semibold') {
            return fontStyle !== 'italic'
                ? this.fontFamilies.semiBold
                : this.fontFamilies.semiBoldItalic;
        }
        else if (fontWeight === 700 ||
            fontWeight === '700' ||
            fontWeight === 'bold') {
            return fontStyle !== 'italic'
                ? this.fontFamilies.bold
                : this.fontFamilies.boldItalic;
        }
        else if (fontWeight === '800' || fontWeight === 800) {
            return fontStyle !== 'italic'
                ? this.fontFamilies.extraBold
                : this.fontFamilies.extraBoldItalic;
        }
        else if (fontWeight === 900 ||
            fontWeight === '900' ||
            fontWeight === 'black') {
            return fontStyle !== 'italic'
                ? this.fontFamilies.black
                : this.fontFamilies.blackItalic;
        }
        else {
            // this is default, e.g. fontWeight === 400
            return fontStyle !== 'italic'
                ? this.fontFamilies.regular
                : this.fontFamilies.regularItalic;
        }
    }
}
FontFamilyUtils.fontFamilies = {
    bold: 'Gilroy-Bold',
    thin: 'Gilroy-Thin',
    light: 'Gilroy-Light',
    black: 'Gilroy-Black',
    medium: 'Gilroy-Medium',
    regular: 'Gilroy-Regular',
    semiBold: 'Gilroy-SemiBold',
    extraBold: 'Gilroy-ExtraBold',
    thinItalic: 'Gilroy-ThinItalic',
    boldItalic: 'Gilroy-BoldItalic',
    ultraLight: 'Gilroy-UltraLight',
    lightItalic: 'Gilroy-LightItalic',
    blackItalic: 'Gilroy-BlackItalic',
    mediumItalic: 'Gilroy-MediumItalic',
    regularItalic: 'Gilroy-RegularItalic',
    semiBoldItalic: 'Gilroy-SemiBoldItalic',
    extraBoldItalic: 'Gilroy-ExtraBoldItalic',
    ultraLightItalic: 'Gilroy-UltraLightItalic',
};
