'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Theme = 'trading' | 'integrate' | 'web3' | 'modelmentions' | 'webdesign' | null;

interface ThemeContextType {
    hoveredTheme: Theme;
    setHoveredTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [hoveredTheme, setHoveredTheme] = useState<Theme>(null);

    return (
        <ThemeContext.Provider value={{ hoveredTheme, setHoveredTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useThemeContext() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useThemeContext must be used within a ThemeProvider');
    }
    return context;
}
