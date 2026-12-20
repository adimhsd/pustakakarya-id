import React from 'react';
import { motion as Motion } from 'framer-motion';
import { LOCALIZED_CONTENT, COMPANY_INFO } from '../../constants';
import { useLanguage } from '../../context/LanguageContext';
import SplitHeading from '../ui/SplitHeading';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const Hero = () => {
    const { language } = useLanguage();
    const content = LOCALIZED_CONTENT[language].hero;

    return (
        <section className="pt-24 pb-7 md:pt-28 md:pb-10 px-6">
            <div className="max-w-7xl mx-auto text-center">
                <Motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                    className="inline-flex items-center gap-2 persona-tag px-3.5 py-1 text-xs mb-3"
                >
                    <span className="w-2 h-2 rounded-full bg-ubuntu-orange"></span>
                    <span>{COMPANY_INFO.name}</span>
                </Motion.div>

                <Motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
                    className="font-mono text-xs text-ink-muted mb-3"
                >
                    {content.badge}
                </Motion.div>

                <SplitHeading
                    as="h1"
                    immediate
                    delay={0.1}
                    className="text-3xl md:text-5xl font-bold leading-tight mb-3 md:mb-4 text-ink-primary"
                >
                    {content.headlinePrefix} <br className="hidden md:block" />
                    <span className="text-ubuntu-orange">{content.headlineHighlight}</span>
                </SplitHeading>

                <Motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT_EXPO }}
                    className="text-sm md:text-base text-ink-secondary max-w-3xl mx-auto mb-6 md:mb-7 leading-relaxed"
                >
                    {content.subheadline}
                </Motion.p>

                <Motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.38, ease: EASE_OUT_EXPO }}
                    className="flex flex-col sm:flex-row justify-center gap-3"
                >
                    <Motion.a
                        href={content.ctaPrimary.href}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="btn-primary bg-ubuntu-orange hover:bg-ubuntu-orangeHover active:bg-ubuntu-orangeActive text-white px-6 py-2.5 rounded-[8px] font-medium transition-colors"
                    >
                        {content.ctaPrimary.label}
                    </Motion.a>
                    <Motion.a
                        href={content.ctaSecondary.href}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="btn bg-surface-card hover:bg-surface-hover border border-line hover:border-[var(--border-highlight)] text-ink-primary px-6 py-2.5 rounded-[8px] font-medium transition-colors"
                    >
                        {content.ctaSecondary.label}
                    </Motion.a>
                </Motion.div>
            </div>
        </section>
    );
};

export default Hero;
