import React from 'react';
import { motion as Motion } from 'framer-motion';
import { LOCALIZED_CONTENT } from '../../constants';
import { useLanguage } from '../../context/LanguageContext';
import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';
import SplitHeading from '../ui/SplitHeading';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const PALETTE_MAP = {
    blue: {
        badge: 'badge-cyan',
        link: 'text-ubuntu-orange',
        dot: 'bg-ubuntu-orange',
    },
    purple: {
        badge: 'badge-indigo',
        link: 'text-semantic-aubergineText',
        dot: 'bg-ubuntu-aubergine',
    },
    green: {
        badge: 'badge-emerald',
        link: 'text-semantic-emerald',
        dot: 'bg-semantic-emerald',
    },
    orange: {
        badge: 'badge-amber',
        link: 'text-semantic-amber',
        dot: 'bg-semantic-amber',
    },
};

const Ecosystem = () => {
    const { language } = useLanguage();
    const content = LOCALIZED_CONTENT[language].ecosystem;

    return (
        <section id="ecosystem" className="py-[var(--section-pad)] bg-transparent">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-7 md:mb-8">
                    <div className="font-mono text-xs uppercase tracking-wider text-ubuntu-orange mb-1.5">
                        {content.kicker}
                    </div>
                    <SplitHeading
                        as="h2"
                        className="text-2xl md:text-3xl font-bold text-ink-primary mb-2 text-balance"
                    >
                        {content.title}
                    </SplitHeading>
                    <p className="text-sm md:text-base text-ink-muted max-w-2xl mx-auto">
                        {content.subtitle}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
                    {content.services.map((service, index) => {
                        const palette = PALETTE_MAP[service.color] || PALETTE_MAP.blue;
                        const Icon = service.icon;
                        const isPrimary = service.id === 'dev';

                        return (
                            <Motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, delay: index * 0.09, ease: EASE_OUT_EXPO }}
                                whileHover={{ y: -6, scale: 1.015, transition: { duration: 0.2, ease: 'easeOut' } }}
                                whileTap={{ scale: 0.99 }}
                                className={clsx(
                                    "rounded-[12px] bg-surface-card hover:bg-surface-hover border shadow-[var(--shadow-card)] p-6 transition-[background-color,border-color,box-shadow] duration-200 group flex flex-col h-full",
                                    isPrimary
                                        ? "border-ubuntu-orange/60 ring-1 ring-ubuntu-orange/20 hover:border-ubuntu-orange"
                                        : "border-line hover:border-[var(--border-highlight)]"
                                )}
                            >
                                <div className="flex items-center justify-between gap-2 mb-3.5">
                                    <div
                                        className={clsx(
                                            "w-11 h-11 rounded-[8px] flex items-center justify-center transition duration-300",
                                            palette.badge
                                        )}
                                    >
                                        <Icon size={22} />
                                    </div>
                                    {service.badge && (
                                        <span
                                            className={clsx(
                                                "font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1",
                                                palette.badge
                                            )}
                                        >
                                            {service.badge}
                                        </span>
                                    )}
                                </div>

                                <h3 className="font-bold text-lg text-ink-primary mb-2 text-balance">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-ink-muted mb-5 leading-relaxed">
                                    {service.description}
                                </p>

                                {service.details && service.details.length > 0 && (
                                    <ul className="space-y-2 mb-6 flex-grow">
                                        {service.details.map((detail, idx) => (
                                            <li
                                                key={idx}
                                                className="text-xs text-ink-secondary flex items-start gap-2"
                                            >
                                                <span
                                                    className={clsx(
                                                        "w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0",
                                                        palette.dot
                                                    )}
                                                />
                                                <span>{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <a
                                    href={service.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={clsx(
                                        "text-sm font-semibold flex items-center gap-1.5 hover:underline mt-auto",
                                        palette.link
                                    )}
                                >
                                    <span>{service.cta}</span>
                                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                                </a>
                            </Motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Ecosystem;
