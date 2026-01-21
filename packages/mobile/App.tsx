import React from 'react';
import {
  StatusBar,
  Text,
  StyleSheet,
  View,
  ActivityIndicator,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {NavigationRef} from './src/navigation/navigation.hooks';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {AuthProvider, useAuth} from './src/contexts/auth-context';
import {StackNavigator} from './src/navigation/navigator/stack-navigator';
import LinearGradient from 'react-native-linear-gradient';

function MainNavigator() {
  const {loading} = useAuth();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Загрузка...</Text> // Замени на <ActivityIndicator /> для спиннера
      </View>
    );
  }

  return <StackNavigator />;
}

function App() {
  return (
    <AuthProvider>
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
            <MainNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
});

export default App;
