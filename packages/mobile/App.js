import React from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { NavigationRef } from './src/navigation/navigation.hooks';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StackNavigator } from './src/navigation/navigator/stack-navigator';
import LinearGradient from 'react-native-linear-gradient';
function App() {
    return (React.createElement(GestureHandlerRootView, { style: { flex: 1 } },
        React.createElement(StatusBar, { barStyle: "dark-content" }),
        React.createElement(SafeAreaProvider, null,
            React.createElement(LinearGradient, { colors: ['#0b0b16', '#102033', '#3a1c5a', '#050509'], start: { x: 0, y: 0 }, end: { x: 1, y: 1 }, style: StyleSheet.absoluteFill }),
            React.createElement(NavigationContainer, { ref: NavigationRef },
                React.createElement(StackNavigator, null)))));
}
export default App;
