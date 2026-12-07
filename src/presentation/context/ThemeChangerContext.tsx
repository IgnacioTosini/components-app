import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { useColorScheme } from "nativewind";
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeChangerContextType {
    currentTheme: 'light' | 'dark';
    isSystemTheme: boolean;

    toggleTheme: () => void;
    setSystemTheme: () => void;
}

const ThemeChangerContext = createContext<ThemeChangerContextType>({} as ThemeChangerContextType);

export const useThemeChangerContext = () => {
    const themeChanger = useContext(ThemeChangerContext);
    return themeChanger;
}

export const ThemeChangerProvider = ({ children }: PropsWithChildren) => {
    const { colorScheme, setColorScheme } = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');
    const [isSystemThemeEnabled, setIsSystemThemeEnabled] = useState(true);

    const currentTheme = isSystemThemeEnabled ? colorScheme : (isDarkMode ? 'dark' : 'light');

    useEffect(() => {
        AsyncStorage.getItem('selected-theme').then((theme) => {
            if (!theme) return;

            setIsSystemThemeEnabled(theme === 'system');
            setIsDarkMode(theme === 'dark');
            setColorScheme(theme === 'system' ? 'system' : (theme === 'dark' ? 'dark' : 'light'));
        })
    }, [setColorScheme]);

    return (
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <ThemeChangerContext.Provider value={{
                currentTheme: currentTheme ?? 'light',
                isSystemTheme: isSystemThemeEnabled,
                toggleTheme: async () => {
                    setIsDarkMode(prev => !prev);
                    setColorScheme(isDarkMode ? 'light' : 'dark');
                    setIsSystemThemeEnabled(false);
                    await AsyncStorage.setItem('selected-theme', isDarkMode ? 'light' : 'dark');
                },
                setSystemTheme: async () => {
                    setIsSystemThemeEnabled(true);
                    setColorScheme('system');
                    await AsyncStorage.setItem('selected-theme', 'system');
                }
            }}>
                {children}
            </ThemeChangerContext.Provider>
        </ThemeProvider>
    )
}