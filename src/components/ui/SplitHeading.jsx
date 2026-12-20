import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useLanguage } from '../../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger, SplitText);

const SplitHeading = ({
    as = 'h2',
    className = '',
    children,
    immediate = false,
    stagger = 0.045,
    duration = 0.65,
    delay = 0,
}) => {
    const Tag = as;
    const { language } = useLanguage();
    const headingRef = useRef(null);

    useLayoutEffect(() => {
        const el = headingRef.current;
        if (!el) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        let split;
        const ctx = gsap.context(() => {
            split = SplitText.create(el, {
                type: 'words',
                mask: 'words',
            });

            gsap.from(split.words, {
                yPercent: 110,
                opacity: 0,
                duration,
                delay,
                stagger,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                ...(immediate
                    ? {}
                    : {
                          scrollTrigger: {
                              trigger: el,
                              start: 'top 88%',
                              once: true,
                          },
                      }),
            });
        }, headingRef);

        return () => {
            ctx.revert();
            split?.revert();
        };
    }, [language, immediate, stagger, duration, delay]);

    return (
        <Tag key={language} ref={headingRef} className={className}>
            {children}
        </Tag>
    );
};

export default SplitHeading;
