import React, { createContext, useState, useContext, ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
    colors: {
        background: string;
        text: string;
        card: string;
        primary: string;
    };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const themes = {
    light: {
        background: '#ffffff',
        text: '#000000',
        card: '#f0f0f0',
        primary: '#007AFF',
    },
    dark: {
        background: '#121212',
        text: '#ffffff',
        card: '#1e1e1e',
        primary: '#0A84FF',
    },
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [theme, setTheme] = useState<Theme>('light');

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    const value = {
        theme,
        toggleTheme,
        colors: themes[theme],
    };

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
