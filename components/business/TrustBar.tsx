'use client';

import { useEffect, useRef } from 'react';
import styles from './TrustBar.module.css';
import Image from 'next/image';

const PARTNERS = [
    { name: 'UN Procurement', logo: null, text: 'UN Procurement' },
    { name: 'NATO Standards', logo: null, text: 'NATO Standards' },
    { name: 'Red Cross', logo: null, text: 'Red Cross' },
    { name: 'Military EMS', logo: null, text: 'Military EMS' },
    { name: 'Tactical Units', logo: null, text: 'Tactical Units' },
    { name: 'Gov. Healthcare', logo: null, text: 'Gov. Healthcare' },
];

export default function TrustBar() {
    const scrollerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!scrollerRef.current) return;

        const scrollerContent = scrollerRef.current.querySelector(`.${styles.scrollerInner}`);
        if (!scrollerContent) return;

        const scrollerContentArray = Array.from(scrollerContent.children);

        // Clone items for infinite scroll effect
        scrollerContentArray.forEach((item) => {
            const duplicatedItem = item.cloneNode(true);
            (duplicatedItem as HTMLElement).setAttribute('aria-hidden', 'true');
            scrollerContent.appendChild(duplicatedItem);
        });
    }, []);

    return (
        <div className={styles.trustBar}>
            <div className={styles.container}>
                <p className={styles.label}>Trusted by organizations globally</p>
                <div className={styles.scroller} ref={scrollerRef}>
                    <div className={styles.scrollerInner}>
                        {PARTNERS.map((partner, index) => (
                            <div key={index} className={styles.partnerItem}>
                                {/* Placeholder for logos - eventually replace with real images */}
                                <div className={styles.logoPlaceholder}>
                                    {partner.text}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
