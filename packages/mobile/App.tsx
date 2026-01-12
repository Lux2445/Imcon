import React from 'react';
import {StatusBar, StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {NavigationRef} from './src/navigation/navigation.hooks';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {StackNavigator} from './src/navigation/navigator/stack-navigator';
import LinearGradient from 'react-native-linear-gradient';

function App() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaProvider>
        <LinearGradient
          colors={['#0b0b16', '#102033', '#3a1c5a', '#050509']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          style={StyleSheet.absoluteFill}
        />
        <NavigationContainer ref={NavigationRef}>
          <StackNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
