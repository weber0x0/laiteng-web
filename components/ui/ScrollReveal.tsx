"use client";
import { useEffect, useRef, useState } from 'react';

export interface ScrollRevealProps {
    children: React.ReactNode;
    className?: string;
    animation?: 'fade-up' | 'fade-in' | 'scale-in';
    delay?: 100 | 200 | 300 | 400 | 500;
    threshold?: number;
    width?: "full" | "auto";
}

export default function ScrollReveal({
    children,
    className = "",
    animation = 'fade-up',
    delay,
    threshold = 0.15,
    width = "full"
}: ScrollRevealProps) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Fallback for older browsers or no-js (though this is a client component)
        if (!('IntersectionObserver' in window)) {
            // Use setTimeout to avoid synchronous state update in effect warning
            const timer = setTimeout(() => setIsVisible(true), 0);
            return () => clearTimeout(timer);
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect(); // Trigger once
                }
            },
            { threshold }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [threshold]);

    const animationClass = isVisible
        ? `animate-${animation} ${delay ? `delay-${delay}` : ''}`
        : '';

    const widthClass = width === "full" ? "w-full" : "w-auto";

    return (
        <div
            ref={ref}
            className={`${className} ${animationClass} ${widthClass}`}
            /* Initial hidden state */
            style={!isVisible ? { opacity: 0, visibility: 'hidden' } : undefined}
        >
            {children}
        </div>
    );
}
