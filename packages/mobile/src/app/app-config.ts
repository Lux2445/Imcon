import {Platform, PlatformIOSStatic} from 'react-native';

export const AppConfig = {
  isTablet: (Platform as PlatformIOSStatic).isPad ? true : false, // todo: also check aspect ratio for android devices
};
