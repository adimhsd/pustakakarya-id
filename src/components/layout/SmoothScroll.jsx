import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const SmoothScroll = () => {
    const { language } = useLanguage();

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return undefined;

        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            touchMultiplier: 1.5,
        });

        lenis.on('scroll', ScrollTrigger.update);

        const tick = (time) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        let mounted = true;
        document.fonts?.ready?.then(() => {
            if (mounted) ScrollTrigger.refresh();
        });

        const handleAnchorClick = (event) => {
            const anchor = event.target.closest('a[href^="#"]');
            if (!anchor) return;
            const href = anchor.getAttribute('href');
            if (!href) return;

            if (href === '#') {
                event.preventDefault();
                lenis.scrollTo(0);
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                event.preventDefault();
                lenis.scrollTo(target, { offset: -72 });
            }
        };

        document.addEventListener('click', handleAnchorClick);

        return () => {
            mounted = false;
            document.removeEventListener('click', handleAnchorClick);
            gsap.ticker.remove(tick);
            lenis.destroy();
        };
    }, []);

    useEffect(() => {
        const frameId = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });
        return () => cancelAnimationFrame(frameId);
    }, [language]);

    return null;
};

export default SmoothScroll;
