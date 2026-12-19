import React from 'react';
import { LOCALIZED_CONTENT } from '../../constants';
import { useLanguage } from '../../context/LanguageContext';

const About = () => {
    const { language } = useLanguage();
    const content = LOCALIZED_CONTENT[language].about;

    return (
        <section id="about" className="py-[var(--section-pad)] bg-surface-elevated/60 border-y border-line">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-6 md:gap-8 items-center">
                <div>
                    <span className="inline-block font-mono text-xs uppercase tracking-wider text-ubuntu-orange mb-2">
                        {content.kicker}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-ink-primary mb-3">
                        {content.title}
                    </h2>
                    <p className="text-sm md:text-base text-ink-secondary leading-relaxed mb-4">
                        {content.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:gap-4">
                        <div className="rounded-[12px] p-4 bg-surface-card border border-line shadow-[var(--shadow-card)]">
                            <div className="font-bold text-ubuntu-orange text-lg mb-1">{content.visionTitle}</div>
                            <p className="text-sm text-ink-muted leading-relaxed">
                                {content.vision}
                            </p>
                        </div>
                        <div className="rounded-[12px] p-4 bg-surface-card border border-line shadow-[var(--shadow-card)]">
                            <div className="font-bold text-semantic-aubergineText text-lg mb-1">{content.missionTitle}</div>
                            <p className="text-sm text-ink-muted leading-relaxed">
                                {content.mission}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="group relative overflow-hidden rounded-[12px] border border-line hover:border-[var(--border-highlight)] bg-surface-card shadow-[var(--shadow-card)] transition duration-300">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
                        <img
                            src={content.imageUrl}
                            alt={content.imageAlt}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500 ease-in-out"
                            loading="lazy"
                        />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1E1E]/95 via-[#1E1E1E]/75 to-transparent p-5 md:p-6 text-[#F7F7F7]">
                        <div className="font-mono text-[11px] uppercase tracking-wider text-ubuntu-orange mb-1">
                            {content.workspaceLabel}
                        </div>
                        <p className="font-semibold text-sm md:text-base">
                            {content.imageCaption}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
