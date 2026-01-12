import React, { createContext, useState, useContext, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const ThemeContext = createContext(undefined);
export const ThemeProvider = ({ children, }) => {
    const systemTheme = useColorScheme();
    const [theme, setThemeState] = useState('auto');
    const [resolvedTheme, setResolvedTheme] = useState('light');
    // Загружаем сохраненную тему при запуске
    useEffect(() => {
        const loadTheme = async () => {
            try {
                const savedTheme = await AsyncStorage.getItem('app-theme');
                if (savedTheme) {
                    setThemeState(savedTheme);
                }
            }
            catch (error) {
                console.log('Ошибка загрузки темы:', error);
            }
        };
        loadTheme();
    }, []);
    // Определяем resolved theme на основе выбора пользователя и системной темы
    useEffect(() => {
        if (theme === 'auto') {
            setResolvedTheme(systemTheme || 'light');
        }
        else {
            setResolvedTheme(theme);
        }
    }, [theme, systemTheme]);
    const setTheme = async (newTheme) => {
        setThemeState(newTheme);
        try {
            await AsyncStorage.setItem('app-theme', newTheme);
        }
        catch (error) {
            console.log('Ошибка сохранения темы:', error);
        }
    };
    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };
    return (React.createElement(ThemeContext.Provider, { value: { theme, resolvedTheme, toggleTheme, setTheme } }, children));
};
export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
