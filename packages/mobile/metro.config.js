const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const customConfig = {
  transformer: {
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  },
  resolver: {
    assetExts: ['bin', 'bmp', 'gif', 'jpg', 'jpeg', 'png', 'webp'], 
    sourceExts: ['js', 'json', 'ts', 'tsx', 'jsx', 'svg'], 
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), customConfig);
