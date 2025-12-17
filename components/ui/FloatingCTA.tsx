'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import styles from './FloatingCTA.module.css';

export default function FloatingCTA() {
    const [hasMounted, setHasMounted] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    // Prevent hydration mismatch by only rendering after mount
    useEffect(() => {
        setHasMounted(true);
    }, []);

    useEffect(() => {
        if (!hasMounted) return;

        const handleScroll = () => {
            setIsVisible(window.scrollY > 400);
        };

        // Check initial scroll position
        handleScroll();

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [hasMounted]);

    // Always render null on server and initial client render
    if (!hasMounted || !isVisible) return null;

    return (
        <div className={styles.container}>
            {isOpen && (
                <div className={styles.popup}>
                    <div className={styles.popupHeader}>
                        <h4>Get a Quote</h4>
                        <button onClick={() => setIsOpen(false)} className={styles.closeBtn} aria-label="Close">
                            <X size={18} />
                        </button>
                    </div>
                    <div className={styles.popupBody}>
                        <p>Ready to discuss your hemostatic needs?</p>
                        <a href="mailto:sales@laiteng.com" className={styles.emailBtn}>
                            📧 sales@laiteng.com
                        </a>
                        <a href="/contact" className={styles.formBtn}>
                            📝 Contact Form
                        </a>
                    </div>
                </div>
            )}

            <button
                className={styles.fab}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Request Quote"
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
            </button>
        </div>
    );
}
