'use client';

import { useEffect, useState, useRef } from 'react';
import styles from './StatsCounter.module.css';
import { Users, Globe2, ShieldCheck, Award } from 'lucide-react';

const STATS = [
    {
        id: 1,
        label: 'Years Experience',
        value: 10,
        suffix: '+',
        icon: Award,
        description: 'Pioneering hemostatic tech'
    },
    {
        id: 2,
        label: 'Countries Served',
        value: 50,
        suffix: '+',
        icon: Globe2,
        description: 'Global logistics network'
    },
    {
        id: 3,
        label: 'Certifications',
        value: 12,
        suffix: '',
        icon: ShieldCheck,
        description: 'ISO, CE, FDA, TCCC'
    },
    {
        id: 4,
        label: 'Lives Impacted',
        value: 10000,
        suffix: '+',
        icon: Users,
        description: 'In critical scenarios'
    },
];

const Counter = ({ end, duration = 2000, suffix = '' }: { end: number, duration?: number, suffix?: string }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef<HTMLSpanElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (countRef.current) {
            observer.observe(countRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);

            // Ease out quart
            const ease = 1 - Math.pow(1 - percentage, 4);

            setCount(Math.floor(end * ease));

            if (progress < duration) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [isVisible, end, duration]);

    return (
        <span ref={countRef}>
            {count.toLocaleString()}{suffix}
        </span>
    );
};

export default function StatsCounter() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {STATS.map((stat) => (
                        <div key={stat.id} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <stat.icon size={24} className={styles.icon} />
                            </div>
                            <div className={styles.content}>
                                <div className={styles.value}>
                                    <Counter end={stat.value} suffix={stat.suffix} />
                                </div>
                                <h3 className={styles.label}>{stat.label}</h3>
                                <p className={styles.desc}>{stat.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
