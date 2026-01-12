import { Platform } from 'react-native';
export const AppConfig = {
    isTablet: Platform.isPad ? true : false, // todo: also check aspect ratio for android devices
};
