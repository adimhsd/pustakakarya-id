import React from 'react';
import { motion as Motion } from 'framer-motion';
import { LOCALIZED_CONTENT } from '../../constants';
import { useLanguage } from '../../context/LanguageContext';
import { ShieldCheck } from 'lucide-react';
import SplitHeading from '../ui/SplitHeading';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const Legal = () => {
    const { language } = useLanguage();
    const content = LOCALIZED_CONTENT[language].legal;

    return (
        <section id="legal" className="py-[var(--section-pad)] bg-transparent">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-7 md:mb-8">
                    <div className="inline-flex items-center justify-center p-2.5 badge-cyan rounded-full mb-2.5">
                        <ShieldCheck size={20} />
                    </div>
                    <div className="font-mono text-xs uppercase tracking-wider text-ubuntu-orange mb-1.5">
                        {content.kicker}
                    </div>
                    <SplitHeading
                        as="h2"
                        className="text-2xl md:text-3xl font-bold text-ink-primary mb-2"
                    >
                        {content.title}
                    </SplitHeading>
                    <p className="text-sm md:text-base text-ink-muted max-w-2xl mx-auto leading-relaxed">
                        {content.description}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                    {content.documents.map((doc, index) => (
                        <Motion.div
                            key={index}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.5, delay: index * 0.12, ease: EASE_OUT_EXPO }}
                            whileHover={{ y: -6, scale: 1.01, transition: { duration: 0.2, ease: 'easeOut' } }}
                            className="group relative"
                        >
                            <div className="relative overflow-hidden rounded-[12px] border border-line hover:border-[var(--border-highlight)] bg-surface-card shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-300">
                                <div className="aspect-[3/4] md:aspect-[4/3] w-full overflow-hidden bg-surface-elevated">
                                    <img
                                        src={doc.imageUrl}
                                        alt={doc.alt}
                                        className="w-full h-full object-contain group-hover:scale-105 transition duration-500 ease-in-out bg-white"
                                    />
                                </div>
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1E1E]/95 via-[#1E1E1E]/75 to-transparent p-6 text-[#F7F7F7] translate-y-1 group-hover:translate-y-0 transition duration-300">
                                    <h3 className="font-bold text-lg">{doc.title}</h3>
                                    <p className="font-mono text-xs text-[#D4D4D4] mt-1">{doc.subtitle}</p>
                                </div>
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Legal;
