import React from 'react';
import { motion as Motion } from 'framer-motion';
import { LOCALIZED_CONTENT } from '../../constants';
import { useLanguage } from '../../context/LanguageContext';
import { Globe, MessageSquare, ExternalLink } from 'lucide-react';
import SplitHeading from '../ui/SplitHeading';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const Founder = () => {
    const { language } = useLanguage();
    const content = LOCALIZED_CONTENT[language].founder;

    return (
        <section id="founder" className="py-[var(--section-pad)] bg-surface-elevated/60 border-y border-line">
            <div className="max-w-7xl mx-auto px-6">
                <Motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                    whileHover={{ y: -3, transition: { duration: 0.2, ease: 'easeOut' } }}
                    className="flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-8 bg-surface-card border border-line hover:border-[var(--border-highlight)] rounded-[12px] shadow-[var(--shadow-card)] p-6 md:p-8 transition-[border-color,box-shadow] duration-200"
                >
                    {/* Avatar + Status Pill matching adi-muhamad.my.id */}
                    <div className="flex flex-col items-center flex-shrink-0">
                        <div className="relative w-40 h-40 md:w-52 md:h-52">
                            <div
                                className="absolute -inset-1.5 rounded-[24px] opacity-75 blur-[8px]"
                                style={{
                                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-aubergine), var(--color-aubergine-dark))'
                                }}
                                aria-hidden="true"
                            />
                            <img
                                src={content.imageUrl}
                                alt={content.name}
                                className="relative z-10 w-full h-full object-cover rounded-[20px] border-2 border-white/20 bg-surface-base shadow-lg"
                            />
                            <div className="status-pill absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap font-semibold text-xs px-3.5 py-1.5 inline-flex items-center gap-2 shadow-lg">
                                <span className="w-2 h-2 rounded-full bg-semantic-emerald animate-pulse" />
                                <span>{content.statusLabel}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 text-center lg:text-left pt-1 lg:pt-0">
                        <div className="inline-block persona-tag px-3 py-1 text-xs font-semibold mb-2">
                            {content.personaTag}
                        </div>

                        <SplitHeading
                            as="h2"
                            className="text-2xl md:text-3xl font-bold text-ink-primary mb-1.5"
                        >
                            {content.name}
                        </SplitHeading>

                        <div className="space-y-0.5 mb-3.5">
                            <p className="text-sm md:text-base text-ubuntu-orange font-semibold">
                                {content.role}
                            </p>
                            <p className="font-mono text-xs md:text-sm text-ink-muted">
                                {content.academicRole}
                            </p>
                        </div>

                        <p className="text-sm md:text-base text-ink-secondary leading-relaxed mb-3.5">
                            {content.bio}
                        </p>

                        <blockquote className="bg-[image:var(--bg-quote)] border-l-4 border-ubuntu-aubergine p-3.5 rounded-r-[12px] text-sm text-ink-secondary leading-relaxed italic mb-4 text-left">
                            "{content.quote}"
                        </blockquote>

                        {/* Links to adi-muhamad.my.id & Chat AI */}
                        <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                            <a
                                href={content.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium"
                            >
                                <Globe size={16} />
                                <span>{content.websiteLabel}</span>
                                <ExternalLink size={14} />
                            </a>
                            <a
                                href={content.chatUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn inline-flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm font-medium"
                            >
                                <MessageSquare size={15} className="text-ubuntu-orange" />
                                <span>{content.chatLabel}</span>
                            </a>
                        </div>
                    </div>
                </Motion.div>
            </div>
        </section>
    );
};

export default Founder;
