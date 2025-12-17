"use client";

import styles from './page.module.css';
import MapEmbed from '@/components/ui/MapEmbed';
import ContactVisual from '@/components/business/contact/ContactVisual';
import ContactForm from '@/components/business/contact/ContactForm';

export default function ContactPage() {
    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                <ContactVisual />
                <ContactForm />
            </div>

            {/* Map Section */}
            <div style={{ padding: '60px 24px', background: 'var(--color-bg-light)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '32px', fontWeight: 700, textAlign: 'center', marginBottom: '16px', color: 'var(--color-text-primary)' }}>
                        Visit Our Headquarters
                    </h2>
                    <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', marginBottom: '40px' }}>
                        We welcome in-person visits by appointment. Contact us to schedule your visit.
                    </p>
                    <div style={{ height: '400px' }}>
                        <MapEmbed
                            address="Laiteng Medical Headquarters, Shanghai, China"
                            lat={31.2304}
                            lng={121.4737}
                        />
                    </div>
                </div>
            </div>
        </div >
    );
}
