import React, { useId } from 'react';
import { useLanguage } from '../../context/LanguageContext';

const IndonesiaFlagIcon = ({ size = 18 }) => {
    const clipId = useId();

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="rounded-full flex-shrink-0 ring-1 ring-black/15"
        >
            <clipPath id={clipId}>
                <circle cx="12" cy="12" r="12" />
            </clipPath>
            <g clipPath={`url(#${clipId})`}>
                <rect x="0" y="0" width="24" height="12" fill="#CE1126" />
                <rect x="0" y="12" width="24" height="12" fill="#FFFFFF" />
            </g>
        </svg>
    );
};

const UKFlagIcon = ({ size = 18 }) => {
    const clipId = useId();

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="rounded-full flex-shrink-0 ring-1 ring-black/15"
        >
            <clipPath id={clipId}>
                <circle cx="12" cy="12" r="12" />
            </clipPath>
            <g clipPath={`url(#${clipId})`}>
                <rect width="24" height="24" fill="#012169" />
                <path d="M0 0L24 24M24 0L0 24" stroke="#FFFFFF" strokeWidth="4.5" />
                <path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" strokeWidth="2.2" />
                <path d="M12 0V24M0 12H24" stroke="#FFFFFF" strokeWidth="6.5" />
                <path d="M12 0V24M0 12H24" stroke="#C8102E" strokeWidth="3.8" />
            </g>
        </svg>
    );
};

const LanguageToggle = () => {
    const { isEnglish, toggleLanguage } = useLanguage();

    return (
        <button
            type="button"
            onClick={toggleLanguage}
            className="w-9 h-9 rounded-full bg-surface-elevated hover:bg-surface-hover border border-line hover:border-[var(--border-highlight)] text-ink-primary shadow-[var(--shadow-card)] flex items-center justify-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] active:scale-95"
            aria-label={isEnglish ? 'Switch language to Indonesian (IN)' : 'Ganti bahasa ke English (ENG)'}
            title={isEnglish ? 'Ganti ke Bahasa Indonesia (IN)' : 'Switch to English (ENG)'}
        >
            {isEnglish ? <UKFlagIcon size={18} /> : <IndonesiaFlagIcon size={18} />}
        </button>
    );
};

export default LanguageToggle;
