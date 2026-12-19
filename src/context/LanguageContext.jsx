import React, { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);

const getInitialLanguage = () => {
    try {
        const saved = localStorage.getItem('adi_lp_lang');
        if (saved === 'id' || saved === 'en') {
            return saved;
        }
    } catch {
        // Ignore storage errors and fall back to default language
    }
    return 'id';
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(getInitialLanguage);

    useEffect(() => {
        const resolved = language === 'en' ? 'en' : 'id';
        document.documentElement.setAttribute('lang', resolved);
        try {
            localStorage.setItem('adi_lp_lang', resolved);
        } catch {
            // Ignore storage errors
        }
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'id' ? 'en' : 'id'));
    };

    const value = {
        language,
        setLanguage,
        toggleLanguage,
        isEnglish: language === 'en',
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
