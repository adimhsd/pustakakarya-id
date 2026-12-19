import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LOCALIZED_CONTENT } from '../../constants';

const getInitialTheme = () => {
    try {
        const saved = localStorage.getItem('adi_lp_theme');
        if (saved === 'light' || saved === 'dark') {
            return saved;
        }
    } catch {
        // Ignore storage errors and fall back to DOM attribute
    }
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'light' ? 'light' : 'dark';
};

const ThemeToggle = () => {
    const [theme, setTheme] = useState(getInitialTheme);
    const { language } = useLanguage();
    const themeAriaLabel = LOCALIZED_CONTENT[language].navbar.themeAriaLabel;

    useEffect(() => {
        const resolved = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', resolved);
        try {
            localStorage.setItem('adi_lp_theme', resolved);
        } catch {
            // Ignore storage errors
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    const isLight = theme === 'light';

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full bg-surface-elevated hover:bg-surface-hover border border-line hover:border-[var(--border-highlight)] text-ink-primary shadow-[var(--shadow-card)] flex items-center justify-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] active:scale-95"
            aria-label={themeAriaLabel}
            title={themeAriaLabel}
        >
            {isLight ? (
                <Moon
                    size={16}
                    className="text-ubuntu-aubergine fill-ubuntu-aubergine/15"
                    aria-hidden="true"
                />
            ) : (
                <Sun
                    size={16}
                    className="text-ubuntu-orange fill-ubuntu-orange/20"
                    aria-hidden="true"
                />
            )}
        </button>
    );
};

export default ThemeToggle;
