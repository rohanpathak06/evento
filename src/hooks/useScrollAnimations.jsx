import { useEffect } from 'react';

export function useScrollAnimations() {
    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        // Handle staggered children
                        const children = entry.target.querySelectorAll('.fade-in-child');
                        if (children.length > 0) {
                            children.forEach((child, index) => {
                                setTimeout(() => {
                                    child.classList.add('visible');
                                }, index * 60);
                            });
                        }
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        // Observe all fade-in elements
        const targets = document.querySelectorAll('.fade-in, .scale-in');
        targets.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    });
}
